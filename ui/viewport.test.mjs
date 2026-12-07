import assert from "node:assert/strict";
import test from "node:test";

import {
  BASE_MAX_SIDE,
  BASE_SCALE_STEPS,
  MAX_ZOOM,
  MIN_ZOOM,
  REGION_MAX_SCALE,
  REGION_MAX_SIDE,
  basePreviewScale,
  canvasLayout,
  clampCanvasPosition,
  clampZoom,
  needsSharpRegion,
  previewRegion,
  regionCovers,
  visibleCanvasRect,
} from "./.test-dist/viewport.js";

const canvas = { width: 1000, height: 700 };
const whole = (value) => Math.abs(value - Math.round(value)) < 1e-6;

test("zoom stays between 10 % and 800 %", () => {
  assert.equal(MIN_ZOOM, 0.1);
  assert.equal(MAX_ZOOM, 8);
  assert.equal(clampZoom(0.01), 0.1);
  assert.equal(clampZoom(2.5), 2.5);
  assert.equal(clampZoom(20), 8);
  assert.equal(clampZoom(Number.NaN), 1);
});

test("the base preview scale is the first ladder step the screen can use", () => {
  assert.equal(basePreviewScale(canvas, 0.3), 0.3536);
  assert.equal(basePreviewScale(canvas, 0.3536), 0.3536);
  assert.equal(basePreviewScale(canvas, 0.36), 0.5);
  assert.equal(basePreviewScale(canvas, 0.05), 0.125);
  assert.equal(basePreviewScale(canvas, 1), 1);
  // Never above the export size: past 100 % the sharp region takes over.
  assert.equal(basePreviewScale(canvas, 2.5), 1);
  assert.equal(basePreviewScale(canvas, 8), 1);
});

test("the small zoom changes of one gesture ask for the same base render", () => {
  const scales = new Set();
  for (let zoom = 0.51; zoom <= 0.7; zoom += 0.004) scales.add(basePreviewScale(canvas, zoom));
  assert.deepEqual([...scales], [0.7071]);
  // A whole sweep from 10 % to 800 % uses the ladder and nothing else.
  const sweep = new Set();
  for (let zoom = 0.1; zoom <= 8; zoom *= 1.01) sweep.add(basePreviewScale(canvas, zoom));
  assert.ok(sweep.size <= BASE_SCALE_STEPS.length, `${sweep.size} different scales`);
  for (const scale of sweep) assert.ok(BASE_SCALE_STEPS.includes(scale), `${scale} is not a ladder step`);
});

test("the base preview is never softer than the screen below the two ceilings", () => {
  for (let needed = 0.1; needed <= 1; needed += 0.003) {
    assert.ok(basePreviewScale(canvas, needed) >= needed - 1e-9, `scale for ${needed}`);
  }
});

test("a long canvas keeps its base preview under the pixel ceiling", () => {
  const long = { width: 10000, height: 3000 };
  const scale = basePreviewScale(long, 1);
  assert.equal(scale, 0.3536);
  assert.ok(long.width * scale <= BASE_MAX_SIDE);
  assert.ok(needsSharpRegion(scale, 1), "a region supplies what the capped base cannot");
  // Longer than the smallest ladder step allows: the exact ceiling.
  const huge = basePreviewScale({ width: 100000, height: 10 }, 1);
  assert.ok(huge > 0 && 100000 * huge <= BASE_MAX_SIDE, `scale ${huge}`);
});

test("a sharp region is wanted only when the base is softer than the screen", () => {
  assert.equal(needsSharpRegion(1, 1), false);
  assert.equal(needsSharpRegion(1, 0.4), false);
  assert.equal(needsSharpRegion(0.7071, 0.7), false);
  assert.equal(needsSharpRegion(1, 2), true);
  assert.equal(needsSharpRegion(1, 1.25), true);
});

test("the visible rectangle is the viewport cut to the canvas, in document units", () => {
  const visible = visibleCanvasRect(
    canvas,
    { left: -500, top: 100, width: 2000, height: 1400 },
    { left: 0, top: 0, width: 1200, height: 800 },
  );
  assert.deepEqual(visible, { x: 250, y: 0, width: 600, height: 350 });
  assert.equal(visibleCanvasRect(canvas, { left: 2000, top: 0, width: 1000, height: 700 }, { left: 0, top: 0, width: 1200, height: 800 }), null);
});

test("a region request covers the view on the device-pixel grid", () => {
  const region = previewRegion(canvas, { x: 250, y: 0, width: 600, height: 350 }, 2);
  assert.deepEqual(region, { x: 250, y: 0, w: 600, h: 350, scale: 2, pixels: { x: 500, y: 0, width: 1200, height: 700 } });
  // The margin widens it, and the canvas edge cuts it.
  const wide = previewRegion(canvas, { x: 250, y: 0, width: 600, height: 350 }, 2, 96);
  assert.deepEqual(wide, { x: 202, y: 0, w: 696, h: 398, scale: 2, pixels: { x: 404, y: 0, width: 1392, height: 796 } });
});

test("a region at a fractional scale still starts and ends on whole pixels", () => {
  const scale = 1.735;
  const visible = { x: 123.4, y: 55.5, width: 400.2, height: 300.7 };
  const region = previewRegion(canvas, visible, scale, 24);
  assert.ok(region);
  assert.ok(whole(region.x * scale) && whole(region.y * scale), "x × scale and y × scale are whole");
  assert.equal(Math.round(region.w * scale), region.pixels.width);
  assert.equal(Math.round(region.h * scale), region.pixels.height);
  assert.ok(whole(region.w * scale) && whole(region.h * scale));
  assert.ok(regionCovers(region, visible, canvas));
});

test("every region is inside the canvas and inside the engine limits", () => {
  // A fixed pseudo-random sequence: the test is the same on every run.
  let seed = 20261207;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  for (let run = 0; run < 2000; run += 1) {
    const size = { width: 50 + random() * 6000, height: 50 + random() * 6000 };
    const scale = 0.2 + random() * 40;
    const visible = {
      x: -200 + random() * (size.width + 200),
      y: -200 + random() * (size.height + 200),
      width: 1 + random() * 3000,
      height: 1 + random() * 3000,
    };
    const region = previewRegion(size, visible, scale, Math.round(random() * 200));
    if (!region) continue;
    const label = JSON.stringify({ size, scale, visible, region });
    assert.ok(region.x >= 0 && region.y >= 0 && region.w > 0 && region.h > 0, label);
    // The same additions the engine makes before it accepts the region.
    assert.ok(region.x + region.w <= size.width && region.y + region.h <= size.height, label);
    assert.ok(region.scale > 0 && region.scale <= REGION_MAX_SCALE, label);
    assert.ok(region.pixels.width <= REGION_MAX_SIDE && region.pixels.height <= REGION_MAX_SIDE, label);
    assert.equal(Math.round(region.w * region.scale), region.pixels.width, label);
    assert.equal(Math.round(region.h * region.scale), region.pixels.height, label);
    assert.ok(whole(region.x * region.scale) && whole(region.y * region.scale), label);
    // What the viewport shows is covered, to within the last part-pixel of
    // a canvas whose size at this scale is not whole.
    assert.ok(regionCovers(region, visible, size, 1 / region.scale + 1e-6), label);
  }
});

test("a region that reaches the canvas edge ends exactly there", () => {
  const region = previewRegion(canvas, { x: 700, y: 500, width: 900, height: 900 }, 4, 64);
  assert.ok(region);
  assert.equal(region.x + region.w, 1000);
  assert.equal(region.y + region.h, 700);
  assert.equal(previewRegion(canvas, { x: 1200, y: 0, width: 100, height: 100 }, 2), null);
  assert.equal(previewRegion(canvas, { x: 0, y: 0, width: 100, height: 100 }, 0), null);
  assert.equal(previewRegion(canvas, { x: 0, y: 0, width: Number.NaN, height: 100 }, 2), null);
});

test("a viewport with more pixels than the limit lowers the region scale", () => {
  const big = { width: 8000, height: 8000 };
  const visible = { x: 1000, y: 1000, width: 2600, height: 1500 };
  const region = previewRegion(big, visible, 2, 96);
  assert.ok(region);
  assert.ok(region.scale < 2, `scale ${region.scale}`);
  assert.ok(region.pixels.width <= REGION_MAX_SIDE && region.pixels.height <= REGION_MAX_SIDE);
  assert.ok(regionCovers(region, visible, big));
  // The margin is the first thing to go.
  const tight = previewRegion(big, { x: 0, y: 0, width: 2000, height: 1000 }, 2, 500);
  assert.ok(tight);
  assert.equal(tight.scale, 2);
  assert.ok(tight.pixels.width <= REGION_MAX_SIDE);
  // The engine renders no scale above 32.
  assert.equal(previewRegion(canvas, { x: 10, y: 10, width: 20, height: 20 }, 40)?.scale, REGION_MAX_SCALE);
});

test("a region covers a view until the view leaves it", () => {
  const region = { x: 200, y: 100, w: 400, h: 300 };
  assert.equal(regionCovers(region, { x: 250, y: 150, width: 300, height: 200 }, canvas), true);
  assert.equal(regionCovers(region, { x: 150, y: 150, width: 300, height: 200 }, canvas), false);
  assert.equal(regionCovers(region, { x: 250, y: 150, width: 400, height: 200 }, canvas), false);
  // A view that passes the canvas edge needs only what the canvas has.
  assert.equal(regionCovers({ x: 600, y: 400, w: 400, h: 300 }, { x: 700, y: 500, width: 900, height: 900 }, canvas), true);
});

test("the canvas layout has one scale for both axes", () => {
  assert.deepEqual(canvasLayout(canvas, 1), { width: 1000, height: 700, scale: 1 });
  assert.deepEqual(canvasLayout(canvas, 2), { width: 2000, height: 1400, scale: 2 });
  const fitted = canvasLayout(canvas, 0.4337);
  assert.equal(fitted.width, 434);
  assert.equal(fitted.scale, 0.434);
  assert.ok(Math.abs(fitted.height - 700 * 0.434) < 1e-9);
  const portrait = canvasLayout({ width: 700, height: 1000 }, 0.4337);
  assert.equal(portrait.height, 434);
  assert.ok(Math.abs(portrait.width - 700 * 0.434) < 1e-9);
  assert.equal(canvasLayout({ width: 10, height: 4 }, 0.001).width, 1);
});

test("the pasteboard keeps part of the canvas in view", () => {
  const view = { left: 100, top: 50, width: 1200, height: 800 };
  const size = { width: 2000, height: 1400 };
  assert.deepEqual(clampCanvasPosition({ left: 300, top: 200 }, size, view, 96), { left: 300, top: 200 });
  // Far right and far down: 96 pixels of the canvas remain.
  assert.deepEqual(clampCanvasPosition({ left: 5000, top: 5000 }, size, view, 96), { left: 100 + 1200 - 96, top: 50 + 800 - 96 });
  // Far left and far up.
  assert.deepEqual(clampCanvasPosition({ left: -9000, top: -9000 }, size, view, 96), { left: 100 + 96 - 2000, top: 50 + 96 - 1400 });
});
