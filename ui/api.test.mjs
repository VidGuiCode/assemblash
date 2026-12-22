import test from "node:test";
import assert from "node:assert/strict";

import { pngUrl } from "./.test-dist/api.js";

test("gallery options stay opt-in and older listings never trigger a locking thumbnail", async () => {
  const { listProjectsWithUnreadable, galleryThumbnailUrl, thumbnailUrl } = await import("./.test-dist/api.js");
  const original = globalThis.fetch;
  const paths = [];
  const previous = { id: "my project", documentId: "doc_one", layers: 2, version: 3 };
  const card = { ...previous, width: 420.25, height: 900, isTemplate: true, modifiedMs: null };
  const unreadable = [{ id: "damaged", reason: "invalid document" }];
  const controller = new AbortController();
  globalThis.fetch = async (path, init) => {
    paths.push(path);
    if (paths.length === 1) return Response.json({ projects: [previous] });
    assert.equal(init.signal, controller.signal);
    return Response.json({ projects: [card], unreadable });
  };
  try {
    assert.deepEqual(await listProjectsWithUnreadable(), { projects: [previous], unreadable: [] });
    assert.equal(galleryThumbnailUrl(previous), null);
    assert.equal(thumbnailUrl(previous.id), "/api/projects/my%20project/thumbnail.png");
    const listing = await listProjectsWithUnreadable("été & mai", 201, {
      sort: "name", templatesOnly: true, signal: controller.signal,
    });
    assert.deepEqual(listing, { projects: [card], unreadable });
    assert.equal(galleryThumbnailUrl(listing.projects[0]), "/api/projects/my%20project/thumbnail.png?view=gallery");
    assert.deepEqual(paths, [
      "/api/projects?limit=200",
      "/api/projects?limit=201&query=%C3%A9t%C3%A9+%26+mai&sort=name&templatesOnly=true",
    ]);
  } finally {
    globalThis.fetch = original;
  }
});

test("a document of another page than the one asked for is refused", async () => {
  const { getDocument, openDocument } = await import("./.test-dist/api.js");
  const original = globalThis.fetch;
  globalThis.fetch = async () => Response.json({ id: "doc_THREE" });
  try {
    const refused = (error) => error.code === "pageDocumentMismatch" &&
      error.details.pageId === "doc_TWO" && error.details.foundPageId === "doc_THREE";
    await assert.rejects(getDocument("deck", "doc_TWO"), refused);
    await assert.rejects(openDocument("deck", "doc_TWO"), refused);
    assert.equal((await getDocument("deck", "doc_THREE")).id, "doc_THREE");
    // A project with one page has no page id in its requests.
    assert.equal((await getDocument("deck", null)).id, "doc_THREE");
  } finally {
    globalThis.fetch = original;
  }
});

test("a document keeps the revision that came with it, and an edit can name it", async () => {
  const { getDocument, applyOperation, noteRevision, revisionOf } = await import("./.test-dist/api.js");
  const original = globalThis.fetch;
  const bodies = [];
  globalThis.fetch = async (_path, init) => {
    if (!init) return Response.json({ id: "doc_ONE" }, { headers: { "x-assemblash-revision": "1-a" } });
    bodies.push(JSON.parse(init.body));
    return Response.json({ version: 2, document: { id: "doc_ONE" }, revision: "2-b" });
  };
  try {
    const read = await getDocument("card", null);
    assert.equal(revisionOf(read), "1-a");
    const copy = structuredClone(read);
    assert.equal(revisionOf(copy), null);
    noteRevision(copy, revisionOf(read));
    assert.equal(revisionOf(copy), "1-a");
    const written = await applyOperation("card", null, { op: "updateCanvas", guides: [] }, 1, false, revisionOf(read));
    assert.equal(revisionOf(written.document), "2-b");
    await applyOperation("card", null, { op: "updateCanvas", width: 5 }, 2);
    assert.equal(bodies[0].expectedRevision, "1-a");
    assert.equal("expectedRevision" in bodies[1], false);
  } finally {
    globalThis.fetch = original;
  }
});

test("hue rotation starts neutral and exposes degrees", async () => {
  const { newEffect, effectFields } = await import("./.test-dist/api.js");
  assert.deepEqual(newEffect("hueRotate"), { type: "hueRotate", degrees: 0 });
  assert.deepEqual(effectFields({ type: "hueRotate", degrees: -90 }), [
    { name: "degrees", value: -90, kind: "number" },
  ]);
});

test("invert starts neutral and exposes its amount", async () => {
  const { newEffect, effectFields } = await import("./.test-dist/api.js");
  assert.deepEqual(newEffect("invert"), { type: "invert", amount: 0 });
  assert.deepEqual(effectFields({ type: "invert", amount: 0.75 }), [
    { name: "amount", value: 0.75, kind: "number" },
  ]);
});

test("saved text styles include paragraph spacing and an explicit zero reset", async () => {
  const { styleOf } = await import("./.test-dist/api.js");
  const layer = { type: "text", fontFamily: "Noto Sans", fontSize: 32, runs: [{ text: "A", future: 7 }] };
  assert.equal(styleOf(layer).paragraphSpacing, 0);
  assert.equal(styleOf({ ...layer, paragraphSpacing: 17.25 }).paragraphSpacing, 17.25);
  assert.equal(Object.hasOwn(styleOf(layer), "runs"), false);
  assert.equal(styleOf({ ...layer, align: "justify" }).align, "justify");
});

test("drag preview URLs keep layer filtering out of the operation API", () => {
  const selected = pngUrl("my project", 7, 1, { only: ["layer_one", "layer_two"] });
  const base = pngUrl("my project", 7, 1, { exclude: ["layer_one"] });

  assert.equal(
    selected,
    "/api/projects/my%20project/preview.png?scale=1&v=7&only=layer_one%2Clayer_two",
  );
  assert.equal(
    base,
    "/api/projects/my%20project/preview.png?scale=1&v=7&exclude=layer_one",
  );
});

test("an interactive preview URL asks for fast encoding and keeps the old order", () => {
  assert.equal(
    pngUrl("demo", 3, 0.7071, { encode: "fast" }),
    "/api/projects/demo/preview.png?scale=0.7071&v=3&encode=fast",
  );
  assert.equal(
    pngUrl("demo", 3, 1, { exclude: ["layer_one"], encode: "fast" }),
    "/api/projects/demo/preview.png?scale=1&v=3&exclude=layer_one&encode=fast",
  );
  // A request without options is the request the export promise is made on.
  assert.equal(pngUrl("demo", 3), "/api/projects/demo/preview.png?scale=1&v=3");
});

test("a region preview URL carries all four region parameters in document units", () => {
  const url = pngUrl("my project", 12, 4, { region: { x: 202, y: 0.25, w: 696, h: 398.5 }, encode: "fast" });
  assert.equal(
    url,
    "/api/projects/my%20project/preview.png?scale=4&v=12&x=202&y=0.25&w=696&h=398.5&encode=fast",
  );
  // The numbers survive the URL exactly: the engine sees what the page computed.
  const exact = { x: 1 / 3, y: 123.4 / 1.735, w: 1000 / 7, h: 0.1 + 0.2 };
  const query = new URL(pngUrl("demo", 1, 1.735, { region: exact }), "http://localhost").searchParams;
  for (const [name, value] of Object.entries(exact)) assert.equal(Number(query.get(name)), value);
  assert.equal(query.has("encode"), false);
  // A region with layer filters keeps both.
  const filtered = new URL(pngUrl("demo", 1, 2, { only: ["a", "b"], region: { x: 0, y: 0, w: 10, h: 10 } }), "http://localhost").searchParams;
  assert.equal(filtered.get("only"), "a,b");
  assert.equal(filtered.get("w"), "10");
});

test("a cancelled image request reaches the caller as an abort, not as a refusal", async () => {
  const { imageObjectUrl, isAbort } = await import("./.test-dist/api.js");
  const original = globalThis.fetch;
  const seen = [];
  globalThis.fetch = (path, init) => new Promise((_resolve, reject) => {
    seen.push({ path, signal: init?.signal });
    init?.signal?.addEventListener("abort", () => reject(init.signal.reason));
  });
  try {
    const controller = new AbortController();
    const pending = imageObjectUrl("/api/projects/demo/preview.png?scale=1&v=1", controller.signal);
    controller.abort();
    const error = await pending.then(() => null, (reason) => reason);
    assert.ok(error, "the request is rejected");
    assert.equal(isAbort(error), true);
    assert.equal(seen[0].signal, controller.signal, "the signal reaches fetch");
    assert.equal(isAbort(new Error("refused")), false);
    assert.equal(isAbort(null), false);
  } finally {
    globalThis.fetch = original;
  }
});

// The write routes carry `includeDocument`, and the history read bounds its
// read. Both are transport contracts the interface relies on: the first removes
// the read-after-write round trip from every edit, the second stops a history
// read from growing with the journal.
test("a write asks for the document it produced back in the same response", async () => {
  const calls = [];
  const original = globalThis.fetch;
  globalThis.fetch = async (path, init) => {
    calls.push({ path, init });
    return new Response(
      JSON.stringify({ version: 2, dryRun: false, transactionId: "t1", document: { version: 2 } }),
      { status: 200, headers: { "content-type": "application/json" } },
    );
  };
  try {
    const { applyOperationBatch } = await import("./.test-dist/api.js");
    const result = await applyOperationBatch("p", null, "move", [{ op: "move", id: "a", dx: 1, dy: 2 }], 1);

    assert.equal(calls.length, 1);
    assert.equal(
      calls[0].path,
      "/api/projects/p/operation-batches?includeDocument=true",
      "the batch ride-along is opt-in over the URL, leaving the body schema untouched",
    );
    assert.deepEqual(result.document, { version: 2 }, "the response carries the produced document");
  } finally {
    globalThis.fetch = original;
  }
});

test("a single write asks for the document back the same way", async () => {
  const calls = [];
  const original = globalThis.fetch;
  globalThis.fetch = async (path, init) => {
    calls.push({ path, init });
    return new Response(
      JSON.stringify({ version: 3, dryRun: false }),
      { status: 200, headers: { "content-type": "application/json" } },
    );
  };
  try {
    const { applyOperation } = await import("./.test-dist/api.js");
    await applyOperation("p", null, { op: "move", id: "a", dx: 1, dy: 2 }, 2);

    assert.equal(calls.length, 1);
    assert.equal(calls[0].path, "/api/projects/p/operations?includeDocument=true");
  } finally {
    globalThis.fetch = original;
  }
});

test("a write names the page it was made for, whatever page is active", async () => {
  const api = await import("./.test-dist/api.js");
  const calls = [];
  const original = globalThis.fetch;
  globalThis.fetch = async (path, init) => {
    calls.push({ path, body: typeof init.body === "string" ? JSON.parse(init.body) : null });
    return Response.json({ version: 2 });
  };
  try {
    api.setActivePage("deck", "doc_TWO");
    const canvas = { op: "updateCanvas", width: 10 };
    await api.applyOperation("deck", "doc_ONE", canvas, 1);
    await api.applyOperationBatch("deck", "doc_ONE", "paste", [canvas], 1);
    await api.uploadAsset("deck", "doc_ONE", new File(["x"], "a.png"));
    // A project with one page sends no page id, as before 1.17.1.
    await api.applyOperation("deck", null, canvas, 1);
    await api.uploadAsset("deck", null, new File(["x"], "a.png"));
    assert.deepEqual(calls.map((call) => call.body?.pageId ?? null), ["doc_ONE", "doc_ONE", null, null, null]);
    assert.equal(calls[2].path, "/api/projects/deck/assets?filename=a.png&pageId=doc_ONE");
    assert.equal(calls[4].path, "/api/projects/deck/assets?filename=a.png");
    api.setPageRoot("deck", "doc_ONE");
    await assert.rejects(api.addGeneratedLayer("deck", "doc_TWO", { spec: {} }, 1), { code: "pageNotSupported" });
    assert.equal(calls.length, 5, "a refused page sends no request");
  } finally {
    api.setActivePage("deck", null);
    api.setPageRoot("deck", null);
    globalThis.fetch = original;
  }
});

test("the history read names a tail instead of reading the whole journal", async () => {
  const calls = [];
  const original = globalThis.fetch;
  globalThis.fetch = async (path, init) => {
    calls.push({ path, init });
    return new Response(JSON.stringify({ position: 9, head: 9, entries: [] }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  };
  try {
    const { getHistory } = await import("./.test-dist/api.js");
    await getHistory("p");

    assert.equal(calls.length, 1);
    assert.equal(calls[0].path, "/api/projects/p/history?tail=100");
  } finally {
    globalThis.fetch = original;
  }
});

test("a generated layer is read from its reserved key, and other layers are not", async () => {
  const { generatedRecordOf, GENERATED_META_KEYS, CHART_TYPES } = await import("./.test-dist/api.js");
  const spec = { kind: "chart", type: "bar", categories: ["a"], series: [] };
  const chart = { id: "l1", type: "svg", asset: "a1", "assemblash.chart": { spec, generator: "assemblash 1.15.0" } };
  assert.deepEqual(generatedRecordOf(chart), { kind: "chart", spec });
  const qr = { id: "l2", type: "svg", asset: "a2", "assemblash.qr": { spec: { kind: "qr", data: "x" } } };
  assert.equal(generatedRecordOf(qr)?.kind, "qr");
  // An image with the key, a record with no spec, and a plain SVG are not generated.
  assert.equal(generatedRecordOf({ ...chart, type: "image" }), null);
  assert.equal(generatedRecordOf({ id: "l3", type: "svg", "assemblash.table": { generator: "x" } }), null);
  assert.equal(generatedRecordOf({ id: "l4", type: "svg", asset: "a4" }), null);
  assert.deepEqual(Object.values(GENERATED_META_KEYS), ["assemblash.chart", "assemblash.table", "assemblash.qr"]);
  // The interface offers the chart types the engine accepts, in its order.
  assert.deepEqual(CHART_TYPES, ["bar", "column", "line", "area", "pie", "donut", "scatter"]);
});

test("exportDocument sends pdfMode and pageSize only when supplied and returns warnings", async () => {
  const { exportDocument } = await import("./.test-dist/api.js");
  const original = globalThis.fetch;
  const bodies = [];
  const warnings = [{ code: "pdfVectorFallback", message: "page 1, layer l_blur: rasterized effect (blur)", layerId: "l_blur" }];
  globalThis.fetch = async (path, init) => {
    assert.equal(path, "/api/projects/demo/export");
    bodies.push(JSON.parse(init.body));
    return Response.json({ path: "exports/out.pdf", bytes: 420, width: 1000, height: 700, warnings });
  };
  try {
    await exportDocument("demo", "plain", 2);
    const pdf = await exportDocument("demo", "vec", 1, {
      format: "pdf", pdfMode: "vector", pageSize: "a4", print: true, pages: "deck",
    });
    assert.deepEqual(bodies, [
      { name: "plain", scale: 2 },
      { name: "vec", scale: 1, format: "pdf", pages: "deck", print: true, pdfMode: "vector", pageSize: "a4" },
    ]);
    assert.deepEqual(pdf.warnings, warnings);
  } finally {
    globalThis.fetch = original;
  }
});

test("only an answer that would be the same again is a refusal", async () => {
  const { ApiError, isRefusal } = await import("./.test-dist/api.js");
  for (const status of [400, 403, 404, 409, 422]) assert.equal(isRefusal(new ApiError("no", "no", null, status)), true, `${status}`);
  for (const status of [408, 425, 429, 500, 502, 503, 504]) assert.equal(isRefusal(new ApiError("no", "no", null, status)), false, `${status}`);
  assert.equal(isRefusal(new ApiError("unauthorized", "log in", null)), true);
  assert.equal(isRefusal(new TypeError("Failed to fetch")), false);
});

// The files of an export have fixed names in the project. Another export can
// replace one of them before the download, so the answer names the content.
test("a download is the file of the answer, or an error", async () => {
  const { fetchExport, ApiError } = await import("./.test-dist/api.js");
  const original = globalThis.fetch;
  const url = "/api/projects/p/exports/deck-1?format=jpeg";
  const serve = (body, hash) => {
    globalThis.fetch = async (path, init) => {
      assert.equal(path, url);
      assert.equal(init.cache, "no-store");
      return new Response(body, { status: 200, headers: hash === null ? {} : { "x-assemblash-hash": hash } });
    };
  };
  const replaced = (error) => error instanceof ApiError && error.code === "exportReplaced";
  try {
    serve("page", "sha256:aa");
    assert.equal(await (await fetchExport(url, { hash: "sha256:aa", bytes: 4 })).text(), "page");
    await assert.rejects(fetchExport(url, { hash: "sha256:bb", bytes: 4 }), replaced, "another file");
    await assert.rejects(fetchExport(url, { hash: "sha256:aa", bytes: 5 }), replaced, "a part of the file");
    serve("page", null);
    await assert.rejects(fetchExport(url, { hash: "sha256:aa", bytes: 4 }), replaced, "a server that does not say it");
    assert.equal(await (await fetchExport(url, { bytes: 4 })).text(), "page", "an answer without a hash has only the length");
    await assert.rejects(fetchExport(url, { bytes: 3 }), replaced);
  } finally {
    globalThis.fetch = original;
  }
});
