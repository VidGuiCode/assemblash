import assert from "node:assert/strict";
import test from "node:test";

import {
  DEFAULT_PAGE_SIZE,
  DEFAULT_PDF_MODE,
  FORMATS,
  PDF_MODES,
  PDF_PAGE_SIZES,
  RESOLUTIONS,
  dimensionsFor,
  downloadTargetFor,
  exportOptionsFor,
  extensionFor,
  hasBleed,
  pdfFallbackWarningsFrom,
  pdfPageLayoutFor,
  roundMm,
} from "./.test-dist/export.js";

function resolution(id) {
  const found = RESOLUTIONS.find((one) => one.id === id);
  assert.ok(found, `missing resolution ${id}`);
  return found;
}

test("landscape exports preserve aspect ratio at every named resolution", () => {
  const document = { canvas: { width: 1920, height: 1080 } };

  assert.deepEqual(dimensionsFor(document, resolution("original")), {
    width: 1920,
    height: 1080,
    scale: 1,
  });
  assert.deepEqual(dimensionsFor(document, resolution("2k")), {
    width: 2048,
    height: 1152,
    scale: 2048 / 1920,
  });
  assert.deepEqual(dimensionsFor(document, resolution("4k")), {
    width: 3840,
    height: 2160,
    scale: 2,
  });
  assert.deepEqual(dimensionsFor(document, resolution("8k")), {
    width: 7680,
    height: 4320,
    scale: 4,
  });
});

test("portrait 8K exports use 7680 pixels on the long edge", () => {
  const document = { canvas: { width: 1080, height: 1920 } };
  assert.deepEqual(dimensionsFor(document, resolution("8k")), {
    width: 4320,
    height: 7680,
    scale: 4,
  });
});

test("non-standard canvases round to whole output pixels", () => {
  const document = { canvas: { width: 1000, height: 333 } };
  assert.deepEqual(dimensionsFor(document, resolution("2k")), {
    width: 2048,
    height: 682,
    scale: 2.048,
  });
});

test("the dialog offers the formats the engine produces, PNG first", () => {
  assert.deepEqual(FORMATS.map((one) => one.id), ["png", "svg", "pdf", "jpeg", "webp"]);
});

test("PNG sends no format fields, so its request is the one from before the formats", () => {
  const document = { canvas: { width: 100, height: 100 } };
  const choice = { format: "png", quality: 40, print: true, pageSet: "deck", pdfMode: "vector", pageSize: "a4" };
  assert.deepEqual(exportOptionsFor(choice, document), {});
  assert.deepEqual(exportOptionsFor({ ...choice, format: "svg" }, document), {});
});

test("each format field goes only with the format that can use it", () => {
  const plain = { canvas: { width: 100, height: 100 } };
  const bled = { canvas: { width: 100, height: 100, bleed: { top: 9, right: 9, bottom: 9, left: 9 } } };
  const choice = { format: "jpeg", quality: 72.4, print: true, pageSet: "deck", pdfMode: "vector", pageSize: "a4" };
  assert.deepEqual(exportOptionsFor(choice, bled), { format: "jpeg", quality: 72 });
  assert.deepEqual(exportOptionsFor({ ...choice, format: "webp" }, bled), { format: "webp" }, "WebP is lossless: no quality, pdfMode or pageSize");
  assert.deepEqual(exportOptionsFor({ ...choice, format: "pdf" }, bled), {
    format: "pdf", pdfMode: "vector", pageSize: "a4", pages: "deck", print: true,
  });
  assert.deepEqual(exportOptionsFor({ ...choice, format: "pdf" }, plain), {
    format: "pdf", pdfMode: "vector", pageSize: "a4", pages: "deck",
  }, "no print without bleed");
  assert.deepEqual(exportOptionsFor({ format: "pdf", quality: 90, pageSet: null, print: false }, bled), {
    format: "pdf", pdfMode: DEFAULT_PDF_MODE, pageSize: DEFAULT_PAGE_SIZE,
  });
});

test("PDF mode defaults to raster and offers raster and vector; page size offers canvas, a4, a3 and letter", () => {
  assert.equal(DEFAULT_PDF_MODE, "raster");
  assert.equal(DEFAULT_PAGE_SIZE, "canvas");
  assert.deepEqual(PDF_MODES.map((one) => one.id), ["raster", "vector"]);
  assert.deepEqual(PDF_PAGE_SIZES.map((one) => one.id), ["canvas", "a4", "a3", "letter"]);
});

test("physical PDF page layouts compute millimeters, swap orientation in landscape and report white padding", () => {
  // Canvas points: 72 pt = 25.4 mm, no padding.
  const pts = pdfPageLayoutFor({ canvas: { width: 720, height: 360 } }, "canvas");
  assert.equal(roundMm(pts.pageWidthMm), 254);
  assert.equal(roundMm(pts.pageHeightMm), 127);
  assert.equal(pts.hasPadding, false);
  assert.equal(pts.landscape, true);

  // Print A4 canvas (2480 x 3508) matches A4 within 0.1 mm tolerance: no padding.
  const a4Exact = pdfPageLayoutFor({ canvas: { width: 2480, height: 3508 } }, "a4");
  assert.equal(a4Exact.pageWidthMm, 210);
  assert.equal(a4Exact.pageHeightMm, 297);
  assert.equal(a4Exact.hasPadding, false);
  assert.equal(a4Exact.landscape, false);

  // Square canvas on portrait A4: top and bottom white padding (43.5 mm each).
  const squareA4 = pdfPageLayoutFor({ canvas: { width: 1080, height: 1080 } }, "a4");
  assert.equal(squareA4.pageWidthMm, 210);
  assert.equal(squareA4.pageHeightMm, 297);
  assert.equal(roundMm(squareA4.artworkWidthMm), 210);
  assert.equal(roundMm(squareA4.artworkHeightMm), 210);
  assert.equal(squareA4.padXMm, 0);
  assert.equal(roundMm(squareA4.padYMm), 43.5);
  assert.equal(squareA4.hasPadding, true);

  // Landscape 16:9 canvas on A3: swaps to 420 x 297 mm, vertical white padding.
  const wideA3 = pdfPageLayoutFor({ canvas: { width: 1920, height: 1080 } }, "a3");
  assert.equal(wideA3.pageWidthMm, 420);
  assert.equal(wideA3.pageHeightMm, 297);
  assert.equal(wideA3.landscape, true);
  assert.equal(roundMm(wideA3.artworkWidthMm), 420);
  assert.equal(roundMm(wideA3.artworkHeightMm), 236.3);
  assert.equal(roundMm(wideA3.padYMm), 30.4);
  assert.equal(wideA3.hasPadding, true);

  // Tall 1:2 portrait canvas on Letter (215.9 x 279.4 mm): horizontal white padding.
  const tallLetter = pdfPageLayoutFor({ canvas: { width: 1000, height: 2000 } }, "letter");
  assert.equal(tallLetter.pageWidthMm, 215.9);
  assert.equal(tallLetter.pageHeightMm, 279.4);
  assert.equal(roundMm(tallLetter.artworkWidthMm), 139.7);
  assert.equal(roundMm(tallLetter.artworkHeightMm), 279.4);
  assert.equal(roundMm(tallLetter.padXMm), 38.1);
  assert.equal(tallLetter.padYMm, 0);
  assert.equal(tallLetter.hasPadding, true);
});

test("pdfVectorFallback warnings parse page, layer, project and reason while ignoring other warning codes", () => {
  const parsed = pdfFallbackWarningsFrom([
    { code: "textOverflowsBox", message: "layer text_1 overflows", layerId: "text_1" },
    { code: "pdfVectorFallback", message: "page 1, layer layer_blur: rasterized effect (blur)", layerId: "layer_blur" },
    { code: "pdfVectorFallback", message: "page 2, layer layer_shadow: rasterized effect (dropShadow)", layerId: "layer_shadow", project: "middle" },
    { code: "pdfVectorFallback", message: "page 3: rasterized effect (filter)" },
    { code: "pdfVectorFallback", message: "custom fallback wording", project: "back" },
  ]);
  assert.deepEqual(parsed, [
    { page: 1, layerId: "layer_blur", project: null, reason: "blur", message: "page 1, layer layer_blur: rasterized effect (blur)" },
    { page: 2, layerId: "layer_shadow", project: "middle", reason: "dropShadow", message: "page 2, layer layer_shadow: rasterized effect (dropShadow)" },
    { page: 3, layerId: null, project: null, reason: "filter", message: "page 3: rasterized effect (filter)" },
    { page: null, layerId: null, project: "back", reason: null, message: "custom fallback wording" },
  ]);
  assert.deepEqual(pdfFallbackWarningsFrom(undefined), []);
});

test("a bleed of zero on every side is no bleed", () => {
  assert.equal(hasBleed({ canvas: { width: 1, height: 1 } }), false);
  assert.equal(hasBleed({ canvas: { width: 1, height: 1, bleed: null } }), false);
  assert.equal(hasBleed({ canvas: { width: 1, height: 1, bleed: { top: 0, right: 0, bottom: 0, left: 0 } } }), false);
  assert.equal(hasBleed({ canvas: { width: 1, height: 1, bleed: { left: 3 } } }), true);
});

test("a JPEG downloads under its .jpg name, the other raster formats under their own", () => {
  const document = { canvas: { width: 10, height: 10 }, version: 1 };
  assert.equal(extensionFor("jpeg"), "jpg");
  assert.deepEqual(downloadTargetFor("jpeg", "p", document, "card"), { url: "/api/projects/p/exports/card.jpg", filename: "card.jpg" });
  assert.deepEqual(downloadTargetFor("pdf", "p", document, "card"), { url: "/api/projects/p/exports/card.pdf", filename: "card.pdf" });
  assert.deepEqual(downloadTargetFor("webp", "p", document, "card"), { url: "/api/projects/p/exports/card.webp", filename: "card.webp" });
});

test("choosing SVG downloads the vector render, not a rasterized export", () => {
  const document = { canvas: { width: 1920, height: 1080 }, version: 7 };
  assert.deepEqual(downloadTargetFor("svg", "poster shop", document, "spring-sale"), {
    url: "/api/projects/poster%20shop/preview.svg?v=7",
    filename: "spring-sale.svg",
  });
  // The page of the dialog, and not the page that the project has now.
  assert.equal(downloadTargetFor("svg", "poster shop", document, "spring-sale", false, "doc_a b").url,
    "/api/projects/poster%20shop/preview.svg?v=7&pageId=doc_a%20b");
  assert.equal(downloadTargetFor("svg", "poster shop", document, "spring-sale", true, "doc_a").url,
    "/api/projects/poster%20shop/exports/spring-sale.svg");
  assert.deepEqual(downloadTargetFor("png", "poster shop", document, "spring-sale"), {
    url: "/api/projects/poster%20shop/exports/spring-sale.png",
    filename: "spring-sale.png",
  });
});
