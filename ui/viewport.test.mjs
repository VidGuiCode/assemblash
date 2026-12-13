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
  canvasLimits,
  clampCanvasPosition,
  freeArea,
  clampZoom,
  engineRendersRegions,
  isRegionAnswer,
  needsSharpRegion,
  pasteboardMargins,
  pngSize,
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
  assert.equal(scale, 0.1768);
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
  // The request carries the scale of the answer: the number the engine reads.
  assert.equal(region.scale, Math.fround(scale));
  assert.ok(whole(region.x * region.scale) && whole(region.y * region.scale), "x × scale and y × scale are whole");
  assert.equal(Math.round(region.w * region.scale), region.pixels.width);
  assert.equal(Math.round(region.h * region.scale), region.pixels.height);
  assert.ok(whole(region.w * region.scale) && whole(region.h * region.scale));
  assert.ok(regionCovers(region, visible, canvas));
});

test("the region scale is a 32-bit number, and the region is on its pixel grid", () => {
  // The engine reads the scale as a 32-bit number. A scale that is not one
  // would put the region between the pixels the engine renders.
  let seed = 1161;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  for (let run = 0; run < 500; run += 1) {
    const scale = 0.3 + random() * 20;
    const region = previewRegion({ width: 3000, height: 2000 }, { x: random() * 2000, y: random() * 1200, width: 600, height: 400 }, scale, 96);
    assert.ok(region);
    assert.equal(Math.fround(region.scale), region.scale, `scale ${region.scale} does not survive 32 bits`);
    // The decimal text of the request reads back as the same 32-bit number.
    assert.equal(Math.fround(Number(String(region.scale))), region.scale);
    for (const value of [region.x, region.y, region.w, region.h]) {
      assert.ok(Math.abs(value * region.scale - Math.round(value * region.scale)) < 1e-9, `${value} × ${region.scale}`);
    }
  }
  assert.equal(previewRegion(canvas, { x: 0, y: 0, width: 100, height: 100 }, 2)?.scale, 2);
  assert.equal(previewRegion(canvas, { x: 0, y: 0, width: 100, height: 100 }, 1e-60), null);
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

test("the pasteboard margins put the canvas origin on a whole device pixel", () => {
  const insets = { left: 48, right: 48, top: 48, bottom: 48 };
  // Pixel ratio 1, a whole viewport: the margin is what the rule says.
  assert.deepEqual(
    pasteboardMargins({ left: 100, top: 50, width: 1203, height: 801 }, insets, 96, 1),
    { left: 1203 - 96 - 96, right: 1203 - 96 - 96, top: 801 - 96 - 96, bottom: 801 - 96 - 96 },
  );
  // A free area smaller than two times the kept part keeps half of itself.
  assert.deepEqual(
    pasteboardMargins({ left: 0, top: 0, width: 150, height: 1000 }, insets, 96, 1),
    { left: 27, right: 27, top: 808, bottom: 808 },
  );
  // No room: the margin is never negative.
  assert.deepEqual(
    pasteboardMargins({ left: 0, top: 0, width: 60, height: 60 }, insets, 96, 1),
    { left: 0, right: 0, top: 0, bottom: 0 },
  );
  let seed = 4242;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  for (const density of [1, 1.1, 1.25, 4 / 3, 1.5, 1.75, 2, 2.625, 3]) {
    for (let run = 0; run < 200; run += 1) {
      const view = { left: random() * 400, top: random() * 200, width: 300 + random() * 1500, height: 300 + random() * 900 };
      const margins = pasteboardMargins(view, insets, 96, density);
      const label = JSON.stringify({ density, view, margins });
      // Where the canvas is with the stage scrolled to its start.
      assert.ok(whole((view.left + insets.left + margins.left) * density), label);
      assert.ok(whole((view.top + insets.top + margins.top) * density), label);
      // The margin after the canvas is a whole number of device pixels, so
      // the end of the scroll range is one too.
      assert.ok(whole(margins.right * density) && whole(margins.bottom * density), label);
      // Less than one device pixel below the rule: 96 pixels stay in the
      // free area, which is the view without the insets of the two sides.
      const free = freeArea(view, insets);
      for (const [margin, length] of [
        [margins.left, free.width], [margins.right, free.width],
        [margins.top, free.height], [margins.bottom, free.height],
      ]) {
        const rule = length - 96;
        assert.ok(margin <= rule + 1e-6 && margin > rule - 1 / density - 1e-6, label);
      }
    }
  }
});

test("the gesture limits are the ends of the scroll range of the settled layout", () => {
  const insets = { left: 48, right: 48, top: 48, bottom: 48 };
  let seed = 99;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  for (const density of [1, 1.1, 1.25, 4 / 3, 2]) {
    for (let run = 0; run < 200; run += 1) {
      const view = { left: random() * 400, top: random() * 200, width: 300 + random() * 1500, height: 300 + random() * 900 };
      const size = { width: 100 + random() * 8000, height: 100 + random() * 8000 };
      const margins = pasteboardMargins(view, insets, 96, density);
      const limits = canvasLimits(view, size, insets, margins);
      const label = JSON.stringify({ density, view, size, margins, limits });
      // The layout: the stage is inset, margin, canvas, margin, inset.
      const stage = {
        width: insets.left + margins.left + size.width + margins.right + insets.right,
        height: insets.top + margins.top + size.height + margins.bottom + insets.bottom,
      };
      assert.ok(stage.width >= view.width && stage.height >= view.height, label);
      // Scroll position 0, and the last scroll position.
      const at = (scroll, origin, start) => start + origin - scroll;
      assert.ok(Math.abs(limits.left.max - at(0, insets.left + margins.left, view.left)) < 1e-9, label);
      assert.ok(Math.abs(limits.left.min - at(stage.width - view.width, insets.left + margins.left, view.left)) < 1e-9, label);
      assert.ok(Math.abs(limits.top.max - at(0, insets.top + margins.top, view.top)) < 1e-9, label);
      assert.ok(Math.abs(limits.top.min - at(stage.height - view.height, insets.top + margins.top, view.top)) < 1e-9, label);
      // At each end, 96 pixels of the canvas are in the free area, to one
      // device pixel. The panels cover the rest of the view.
      const free = freeArea(view, insets);
      const shownAtMax = free.left + free.width - limits.left.max;
      const shownAtMin = limits.left.min + size.width - free.left;
      assert.ok(shownAtMax >= 96 - 1e-6 && shownAtMax < 96 + 1 / density + 1e-6, label);
      assert.ok(shownAtMin >= 96 - 1e-6 && shownAtMin < 96 + 1 / density + 1e-6, label);
      const shownAtTop = free.top + free.height - limits.top.max;
      const shownAtBottom = limits.top.min + size.height - free.top;
      assert.ok(shownAtTop >= 96 - 1e-6 && shownAtTop < 96 + 1 / density + 1e-6, label);
      assert.ok(shownAtBottom >= 96 - 1e-6 && shownAtBottom < 96 + 1 / density + 1e-6, label);
    }
  }
  // A stage smaller than the viewport does not scroll: one position.
  const tiny = canvasLimits({ left: 0, top: 0, width: 60, height: 60 }, { width: 2, height: 2 }, { left: 0, right: 0, top: 0, bottom: 0 },
    pasteboardMargins({ left: 0, top: 0, width: 60, height: 60 }, { left: 0, right: 0, top: 0, bottom: 0 }, 96, 1));
  assert.ok(tiny.left.min <= tiny.left.max && tiny.top.min <= tiny.top.max);
});

test("the kept part of the canvas is in the free area between the panels", () => {
  // A wide inspector on the right, a rail and a drawer on the left, a pill
  // at the top and at the bottom: the insets are not equal.
  const view = { left: 0, top: 52, width: 1280, height: 668 };
  const insets = { left: 376, right: 312, top: 92, bottom: 80 };
  const free = freeArea(view, insets);
  assert.deepEqual(free, { left: 376, top: 144, width: 592, height: 496 });
  // The insets can be larger than the view: the free area is empty, not negative.
  assert.deepEqual(freeArea({ left: 0, top: 0, width: 100, height: 100 }, insets), { left: 376, top: 92, width: 0, height: 0 });
  for (const size of [{ width: 2160, height: 2160 }, { width: 300, height: 200 }, { width: 40, height: 30 }]) {
    const margins = pasteboardMargins(view, insets, 96, 1);
    const limits = canvasLimits(view, size, insets, margins);
    const stay = { x: Math.min(96, size.width), y: Math.min(96, size.height) };
    // The canvas as far right and down as it goes, then as far left and up.
    for (const at of [{ left: limits.left.max, top: limits.top.max }, { left: limits.left.min, top: limits.top.min }]) {
      const shown = {
        x: Math.min(at.left + size.width, free.left + free.width) - Math.max(at.left, free.left),
        y: Math.min(at.top + size.height, free.top + free.height) - Math.max(at.top, free.top),
      };
      assert.ok(shown.x >= stay.x - 1e-6 && shown.y >= stay.y - 1e-6, JSON.stringify({ size, at, shown }));
      // The rule of the pasteboard gives the same position.
      assert.deepEqual(clampCanvasPosition(at, size, free, 96), at);
    }
    // A position past the limits is not one the rule allows.
    const past = clampCanvasPosition({ left: limits.left.max + 50, top: limits.top.min - 50 }, size, free, 96);
    assert.deepEqual(past, { left: limits.left.max, top: limits.top.min });
  }
  // No panels: the free area is the view, and the rule is the one of 1.16.1.
  const none = { left: 0, right: 0, top: 0, bottom: 0 };
  assert.deepEqual(pasteboardMargins(view, none, 96, 1), { left: 1280 - 96, right: 1280 - 96, top: 668 - 96, bottom: 668 - 96 });
});

test("only an engine from 1.16.1 is asked for a region", () => {
  for (const version of ["1.16.1", "1.16.2", "1.16.10", "1.17.0", "1.100.0", "2.0.0", "10.0.0", "v1.16.1", " 1.16.1 ", "1.16.1-rc.1", "1.16.1+build.5"]) {
    assert.equal(engineRendersRegions(version), true, version);
  }
  for (const version of ["1.16.0", "1.15.9", "1.9.99", "0.99.99", "1.16", "1.16.x", "ui-test", "", "1.16.1.5", "latest", "16.1"]) {
    assert.equal(engineRendersRegions(version), false, version);
  }
  // No version, or one that is not text: an older engine.
  for (const version of [undefined, null, 1.161, {}]) assert.equal(engineRendersRegions(version), false);
});

test("the size in a PNG header says whether an answer is the region", () => {
  const header = (width, height) => {
    const bytes = new Uint8Array(24);
    bytes.set([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13, 0x49, 0x48, 0x44, 0x52]);
    new DataView(bytes.buffer).setUint32(16, width);
    new DataView(bytes.buffer).setUint32(20, height);
    return bytes;
  };
  assert.deepEqual(pngSize(header(1392, 796)), { width: 1392, height: 796 });
  // 1080 by 1080 at 800 % and pixel ratio 2: what an older engine answers.
  assert.deepEqual(pngSize(header(17280, 17280)), { width: 17280, height: 17280 });
  assert.deepEqual(pngSize(header(0x80000001, 1)), { width: 0x80000001, height: 1 });
  assert.equal(pngSize(header(10, 10).slice(0, 23)), null);
  assert.equal(pngSize(new Uint8Array(24)), null);
  assert.equal(pngSize(new TextEncoder().encode('{"error":{"code":"notFound"}}')), null);

  const asked = { width: 1392, height: 796 };
  assert.equal(isRegionAnswer({ width: 1392, height: 796 }, asked), true);
  // The engine rounds the size on its side: one pixel is not another image.
  assert.equal(isRegionAnswer({ width: 1393, height: 795 }, asked), true);
  assert.equal(isRegionAnswer({ width: 1394, height: 796 }, asked), false);
  assert.equal(isRegionAnswer({ width: 17280, height: 17280 }, asked), false);
});
