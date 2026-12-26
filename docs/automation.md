# Automation

This page describes the interfaces, the operation layer, the CLI, the HTTP API, the MCP server, and self-hosting.

## Interfaces

| Interface | Best for | Start with |
| --- | --- | --- |
| Reference editor | Creating and refining documents visually | Launch `assemblash` |
| CLI | Shell scripts and straightforward local workflows | `assemblash --help` |
| HTTP API | Applications and custom frontends | `assemblash serve` |
| MCP server | AI agents and MCP-compatible clients | **Connect an AI agent** in the editor, or `assemblash mcp` |
| Rust crates | Embedding the engine directly | `crates/` |

The editor is a reference client. It has no special access. An edit in the editor, a CLI command, an HTTP request, and an MCP tool become the same operations.

```text
Reference editor ───────┐
CLI and scripts ────────┼──> API / typed operations ──> document + history
Custom applications ────┤              │
AI agents via MCP ──────┘              └──────────────> renderer + export
```

The API and the MCP server contain no document logic of their own. `assemblash-core` validates and applies the operations. `assemblash-renderer` renders. The server, MCP, and CLI crates give these functions to different clients.

Assemblash is written in Rust. The reference editor is written in TypeScript and is built into the executable, so you do not need Node.js. The official `scratch` container image contains one static binary.

The reference editor uses React and Mantine for controls, menus, dialogs, font controls, and login. All browser assets ship inside the executable. The editor keeps its document controller and operation queue. The canvas keeps pointer handling and the Rust preview. The asset list embeds every browser file. The login list includes only local login dependencies. The notices include the locked runtime packages and the icon font.

## One operation layer

Every change is one typed operation. The canvas operation is `updateCanvas`. The layer operations are:

- `create`, `update`, `delete`, `duplicate`, `move`, `resize`, `rotate`, `reorder`, `group`, `ungroup`, `setVisible`, `setLocked`, `rename`, `align`, `centerOnCanvas`, `distribute`, and `snapTo`.

The template operations are `definePreset`, `deletePreset`, `applyPreset`, `defineSlot`, `updateSlot`, and `removeSlot`.

Every operation runs against a copy of the document. The engine writes the copy back only after the result validates. A refused operation leaves the document byte-identical.

Each operation has these properties:

- **One transaction.** The history records the operation once. One undo reverts it.
- **Expected version.** A caller sends the document version that it read. If the document has moved on, the engine refuses the operation with `versionConflict`.
- **Expected revision** (from 1.17.5). A version number can come back: an undo and a new edit give the same number to other content. A `revision` does not come back. Send `expectedRevision` when an edit replaces a full list or object that you read, such as `guides`. If the content is not the same, the engine refuses the operation with `versionConflict`, and the details have `actualRevision`. From 1.17.7, the routes for charts, tables and QR codes take it too.
- **Expected step** (from 1.17.7). Undo takes the newest step of the project, and another client can add one at each moment. Send `expectedTransaction` to undo or redo exactly one step, or none. See [Undo or redo one step](#undo-or-redo-one-step).
- **Dry run.** The engine reports what the operation would do and commits nothing.
- **Actor.** The history records `human`, `agent`, `script`, or `adapter`, and an optional name.
- **Protection.** The engine refuses a change to a `protected`, `readOnly`, or `locked` layer. A `locked` layer has the explicit `allowLocked` override. The other two have none.

`POST /api/projects/{id}/operation-batches` applies a group of operations to one cloned document. If one member fails, the server writes nothing. The engine journals the batch, and undoes or redoes it as one step.

## CLI

A launch without arguments creates the workspace, starts the server, and opens the editor. A second launch opens the server that already runs. `assemblash workspace` prints the workspace folder.

Builds need Rust 1.92 or newer.
From the repository root, install the local version.

```sh
cargo install --locked --path crates/assemblash-cli
```

After publication, you can install the tagged version directly.

```sh
cargo install --git https://github.com/VidGuiCode/assemblash --tag v1.17.7 assemblash-cli
```

The main commands:

| Command | Effect |
| --- | --- |
| `new`, `canvas set` | Create a project and change the canvas. |
| `add-text`, `add-rect`, `add-ellipse`, `add-line`, `add-path`, `add-image`, `add-svg` | Add a layer. |
| `set`, `style` | Change layer properties, the blend mode, and the effect stack. |
| `show`, `render`, `export` | Print or write the document, SVG, PNG, PDF, JPEG, or WebP. |
| `undo`, `redo`, `history` | Read or move through the history. |
| `align`, `center`, `distribute`, `snap`, `bounds`, `overlaps` | Measure and place layers. |
| `preset`, `slot`, `slots`, `variants` | Define and fill templates. |
| `page list`, `page add`, `page add-images`, `page duplicate`, `page move`, `page remove` | List and change the pages of a project (1.17.1). See [Pages of a project](#pages-of-a-project). |
| `page-set list`, `page-set show` | List and resolve the page sets of a workspace. |
| `font`, `token`, `workspace` | Manage local state. |
| `serve`, `mcp` | Start an interface. |
| `unlock`, `upgrade`, `styles` | Recover, update, and inspect the build. |

One command is one operation, however many flags it has. The history records it once, and one undo reverts it. `set` changes these properties of a layer:

- name, position, size, rotation, opacity, visibility, lock, blend mode, and effect stack;
- text, runs, font, font size, colour, alignment, line height, font weight, font style, letter spacing, and vertical alignment;
- fill, stroke, stroke width, corner radius, fit, and asset;
- clip, crop, flip, paragraph spacing, path, dash, cap, join, and markers.

`protected` and `readOnly` are layer flags. No interface can change them. A property that the layer kind does not have is refused by name.

Important flags:

| Flag | Effect |
| --- | --- |
| `--layer <LAYER_ID>` | Select the layer to change. |
| `--page <PAGE_ID>` | Select the page to read, change, or export, in a project with more than one page. From 1.17.1. |
| `--expect-version <N>` | Refuse the change if the document moved on. |
| `--actor <KIND>`, `--actor-name <NAME>` | Record who made the change. |
| `--allow-locked` | Change a locked layer. |
| `--font-store <DIR>` | Use this font store. |
| `--font <FILE>`, `--font-dir <DIR>` | Load font files directly on `render` and `export`. |
| `--scale <N>` | Multiply the canvas size. `export` and `variants` only. |
| `--timestamp <TIME>` | Record a timestamp in PNG metadata. PNG only. |
| `--warnings-json` | Print export warnings as JSON on standard output. |
| `--color-space <SPACE>` | Name the colour space of `export`. Only `srgb` is accepted. |
| `--format <FORMAT>` | Write `png` (the default), `svg`, `pdf`, `jpeg` (or `jpg`), or `webp`. `export` and `variants` only. |
| `--quality <N>` | JPEG quality, 1 to 100. The default is 90. `export` and `variants` only. |
| `--pages <SET[:PAGES]>` | Export pages of a page set, for example `deck:1-3,5`. `export` only. |
| `--page-numbers <NUMBERS>` | Export these pages of the project, by number, for example `1,3-5`. `export` only. From 1.17.3. |
| `--page-ids <PAGE_ID>,...` | Export these pages of the project, by page ID. `export` only. From 1.17.3. |
| `--expect-pages <PAGE_ID>,...` | Refuse the export if the page list is another one. `export` only. From 1.17.3. |
| `--separate-files` | Write one numbered image file for each page. `export` only. From 1.17.3. |
| `--workspace <DIR>` | The workspace that holds the page set. `export --pages` only. |
| `--print` | Add trim and bleed boxes and crop marks to a PDF. `export` only. |
| `--pdf-mode <MODE>` | `raster` (the default) or `vector`. PDF only. `export` and `variants`. |
| `--page-size <SIZE>` | `canvas` (the default), `a4`, `a3`, or `letter`. PDF only. `export` and `variants`. |
| `--name <NAME>` | The file stem of a variants PDF. `variants --format pdf` only. |

`render` and `export` take the output path positionally as well as through `--out`. Both print the written path and its `sha256:` digest as one tab-separated line. A script can compare two interfaces without hashing the file itself.

```sh
assemblash font install "Noto Sans" --font-store ./assemblash-fonts
assemblash new ./poster --width 800 --height 400 --background '#f6f4ef'
assemblash add-text ./poster --text "Hello" --font "Noto Sans" --size 64 --x 40 --y 40 --width 720 --height 120
assemblash add-rect ./poster --x 40 --y 200 --width 240 --height 96 --fill '#1d1d1f' --corner-radius 12
assemblash export ./poster --out poster.png --font-store ./assemblash-fonts
```

`assemblash new <PROJECT> --from <SOURCE>` makes a new project as a copy of another project (1.16.0). The copy has the same layers, slots, assets, and canvas. It has fresh document, layer, and asset IDs and an empty history. The engine copies each asset file and checks it against its hash. `--name` sets the document name of the copy. `--from` does not combine with `--width`, `--height`, or `--background`.

```sh
assemblash new ./poster-2 --from ./poster --name "Poster, second run"
```

A PNG export of the copy is the same PNG as an export of the source, apart from the document ID. Each PNG export records the document ID in a text chunk, and the copy has a new document ID.

`assemblash project export <PROJECT> --to <FOLDER>` writes a plain copy of a project into a folder outside the workspace, for example a Git folder (1.16.0). The copy keeps the IDs: it is the same project in another place. It holds `document.json` and the asset files that the document lists. The engine checks each asset against its hash. `--exports` also copies `exports/`. `--history` also copies `history/`, so the copy keeps its undo steps. With `--history`, the copy holds every file in `assets/`, also files that no page lists. An undo or a redo can need them. The lock file is never copied. The folder must not exist, or must be empty. The command prints each file that it writes.

```sh
assemblash project export ./poster --to ../brand-repo/poster
```

`--format` selects another export format. With `--pages`, the pages come from a page set of the workspace, and the one path is the output file:

```sh
assemblash export ./poster poster.jpg --format jpeg --quality 80 --font-store ./assemblash-fonts
assemblash export ./poster poster.webp --format webp --font-store ./assemblash-fonts
assemblash export ./poster poster.pdf --format pdf --print --font-store ./assemblash-fonts
assemblash export ./poster poster-vector.pdf --format pdf --pdf-mode vector --page-size a4 --font-store ./assemblash-fonts
assemblash export --workspace ./workspace --pages deck --format pdf deck.pdf
assemblash export --workspace ./workspace --pages deck:2 --format png page-2.png
```

Without a font flag, `export --pages` uses the font store of the workspace. See [Export formats](paint-and-rendering.md#export-formats) for the rules of each format.

### Pages of a project

From 1.17.1, a project can hold more than one page. See [Pages of a project](document-model.md#pages-of-a-project) for the files and the rules.

| Command | Effect |
| --- | --- |
| `page list <PROJECT>` | Print one line for each page, in order. A line has the page ID, a tab, and the size as `<WIDTH>x<HEIGHT>`. The root page also has a tab and `root`. `--json` prints the JSON of `GET /api/projects/{id}/pages`. |
| `page add <PROJECT>` | Add a blank white page and print its ID. `--at` sets the position. `--width` and `--height` set the size. Without them, the page has the size of the page before it. |
| `page add-images <PROJECT> <FILE>...` | Add one page for each PNG, JPEG, WebP, or GIF file, in the given order, as one undo step. Print the new page IDs. |
| `page duplicate <PROJECT> <PAGE_ID>` | Copy a page directly after it and print the ID of the copy. |
| `page move <PROJECT> <PAGE_ID> --to <N>` | Move a page to position `N`. `N` counts the positions without the page. |
| `page remove <PROJECT> <PAGE_ID>` | Remove a page from the page list. Its files stay, and `undo` restores it. |

Position `0` is before the first page. Without `--at`, the new pages go at the end. `undo` and `redo` work on the full project.

`--page <PAGE_ID>` selects one page for the other commands:

- A change goes to that page. Without `--page`, a change goes to the page of the layers that it names. A change that names no layer goes to the root page.
- `show`, `render`, `bounds`, and `overlaps` read that page. Without `--page`, they read the root page.
- `export` writes that page. Without `--page`, a PDF holds all pages in order, and the other formats hold the root page.
- If the root page is not in the page list, these commands use the first page of the list.
- `--page` with `--pages` (a page set) is refused with `pageWithPageSet`.
- `export` can also write some of the pages (1.17.3). See [Selected pages](paint-and-rendering.md#selected-pages).
- `history`, `slots`, `preset list`, and `variants` read the root page.

```sh
assemblash page add ./deck
assemblash page list ./deck
assemblash add-rect ./deck --page doc_01M8HD41MVVXZGC24NRV1NVJS1 --x 40 --y 40 --width 200 --height 120 --fill '#1d1d1f'
assemblash export ./deck deck.pdf --format pdf
assemblash export ./deck page-2.png --page doc_01M8HD41MVVXZGC24NRV1NVJS1
assemblash export ./deck part.pdf --format pdf --page-numbers 1,3-5
assemblash export ./deck cards.png --page-numbers 1,3-5 --separate-files
```

`add-ellipse` and `add-line` take the same layer box flags. The layer box of a line is the line. Thus `--width` is its length and `--rotation` its angle.

To change a layer later, use `assemblash set`:

```sh
assemblash set ./poster --layer <LAYER_ID> --color '#1d1d1f' --size 72 --line-height 1.4
assemblash set ./poster --layer <LAYER_ID> --weight 700 --letter-spacing 3
```

### A project that is open in the editor

The editor (`assemblash serve`) locks each project that it has open. From 1.16.0, a CLI command that changes such a project sends the change to the editor. The editor applies the change through the same operation layer. The history of the editor records it, and an undo in the editor reverts it.

The command sends the change only when all of these conditions are true:

- The project folder is `<WORKSPACE>/projects/<ID>`.
- The workspace records a running editor in `running.json`, on a loopback address.
- The editor answers and says that it serves this workspace.

The command uses the access token of the workspace, if the workspace has one. It prints the same output as a local run, for example the ID of a new layer. It also writes one line on standard error:

```text
assemblash: ./data/projects/demo is open in the editor at http://127.0.0.1:8787; the change is sent there
```

If the editor has a different version, a warning line follows. The command sends `--expect-version` to the editor. A change that the command made from a read of the document is sent against the version that it read. A refusal from the editor has the same message as a refusal of a local run.

These commands send the change to the editor: `add-text`, `add-rect`, `add-ellipse`, `add-line`, `add-path`, `add-image`, `add-svg`, `set`, `style`, `canvas set`, `undo`, `redo`, `align`, `center`, `distribute`, `snap`, `slot define`, `slot update`, `slot remove`, `preset define`, `preset delete`, and `preset apply`.

These commands send the change to the editor only without some options:

| Command | The change stays local when |
| --- | --- |
| `add-chart`, `add-table` | A font option is set (`--font`, `--font-dir`, `--font-store`, or `ASSEMBLASH_FONT_STORE`). The editor uses the fonts of its workspace. |
| `add-chart`, `add-table`, `add-qr` | `--x` or `--y` is set without `--width` or `--height`. The editor puts such a layer at the origin. |
| `regenerate` | A font option is set. |

In these cases the command fails with `projectLocked` and a hint. Close the project in the editor, then run the command again.

`--no-forward` stops this. The command then fails with `projectLocked`, as before 1.16.0. It is a global flag: it can come before or after the command name.

```sh
assemblash --no-forward add-rect ./data/projects/demo
```

A project outside a workspace, or a workspace with no running editor, gives the `projectLocked` error as before.

## HTTP API

`assemblash serve` listens on `127.0.0.1` by default. It needs no configuration. Every server also serves MCP at `/mcp`. `serve` prints the MCP URL on standard error.

The main routes:

| Route | Purpose |
| --- | --- |
| `GET /api/version`, `GET /api/schema/document`, `GET /api/schema/operation`, `GET /api/capabilities` | Report the version and the path of the running program (`executable`), serve the JSON Schemas, and serve the capability listing. |
| `GET, POST /api/projects` | [List projects](#project-gallery) or create a project. |
| `GET /api/page-sets`, `GET /api/page-sets/{name}` | List the page sets and resolve one set to its ordered pages. Read-only. |
| `GET, DELETE /api/projects/{id}`, `POST /api/projects/{id}/rename` | Read a project summary, delete a project, and rename a project. |
| `POST /api/projects/{id}/duplicate` | Make a new project as a copy, with fresh IDs and an empty history. The body is `{ "id": "<NEW_ID>", "name": "<NAME>" }`; `name` is optional. The answer is `201` with the new project summary, or `409 projectExists`. |
| `GET /api/projects/{id}/document` | Read the document. `?pageId=` reads one page. Without it, the route reads the root page. |
| `GET, POST /api/projects/{id}/pages` | List the pages of a project, or apply one page change (1.17.1). See [Pages](#pages). |
| `GET /api/events` | Follow [live workspace events](live-events.md). |
| `GET /api/activity` | Read the connected agents and up to 50 recent edits. |
| `GET /api/schema/event` | Read the JSON Schema for a stream message. |
| `POST /api/workspace-changed` | Send `{}` to notify the editor of a direct write to disk. |
| `GET /api/projects/{id}/validate` | Validate the document. |
| `POST /api/projects/{id}/operations` | Apply one operation. |
| `POST /api/projects/{id}/operation-batches` | Apply a group of operations. |
| `POST /api/projects/{id}/undo`, `.../redo` | Undo or redo. See [Undo or redo one step](#undo-or-redo-one-step) and [Undo the newest agent edit](live-events.md#undo-the-newest-agent-edit). |
| `GET /api/projects/{id}/history` | Read the journal. `?tail=N` reads the newest `N` entries, up to 1000. `sequence` counts all entries. |
| `POST /api/projects/{id}/assets` | Import an asset. |
| `GET /api/projects/{id}/preview.png`, `.../preview.svg`, `.../thumbnail.png` | Render a preview or thumbnail. See [Preview parameters](#preview-parameters). |
| `GET /api/projects/{id}/text-layout`, `.../overlaps` | Measure one text layer and list overlapping layer pairs. |
| `POST /api/projects/{id}/export` | Write an export. |
| `POST /api/projects/{id}/export-review` | Find the warnings and refusals of an export. It writes no file. |
| `GET /api/projects/{id}/exports/{file}` | Read a written export. |
| `GET /api/projects/{id}/presets`, `.../slots` | List presets and slots. |
| `POST /api/projects/{id}/variants` | Render variant batches. |
| `POST /api/projects/{id}/variants/csv` | Read a variants CSV against the template and render nothing. The body is `{ "csv": "<TEXT>" }`. The answer is `{ "variants": [...] }`. The rules are the same as for `csv` in the variants route. |
| `POST /api/projects/{id}/recover-lock` | Recover a project lock. |
| `POST /api/projects/{id}/close` | Close one project and release its lock. A document request opens it again. If a running request holds the project for more than 5 seconds, the route answers `409 projectOpen` and the project stays open. |
| `GET, PUT /api/open-tabs` | Read and write the open project tabs of the reference interface. |
| `GET, POST /api/fonts`, `POST /api/fonts/install`, `DELETE /api/fonts/{family}` | List the font store, import a font, install a family, and remove a family. |
| `GET /api/update-status`, `POST /api/update-consent`, `GET /api/agent-sessions`, `POST /api/shutdown` | Read and set the update choice, count the connected agents, and stop the server. |
| `POST /api/update-check`, `.../update-install`, `.../update-cancel`, `.../update-restart` | Use the local Studio [update controls](#update-checking). |

An operation request has this shape:

```json
{
  "operation": { "op": "update", "id": "layer_...", "opacity": 0.5 },
  "actor": { "kind": "agent", "name": "my-agent" },
  "expectedVersion": 7,
  "dryRun": false
}
```

The response has `version`, `dryRun`, an optional `transaction` ID, the outcome, optional `warnings`, and an optional `document`. Add `?includeDocument=true` to an operation request to receive the document as `GET .../document` serves it. The response then also has its `revision` (from 1.17.5).

From 1.17.5, an operation request, a dry run and an operation batch take an optional `expectedRevision`. Read it from the `x-assemblash-revision` header of `GET .../document`, from the `revision` of a write response, or from the page list. An older server refuses a request that has this field with `400`, and changes nothing.

From 1.17.7, `POST .../generated-layers` and `PUT .../generated-layers/{layer}` take `expectedRevision` too, and their answers have the new `revision` of the page. An older server refuses the field with `400`. The upload `POST .../assets` compares nothing. Its answer has `previousRevision` and `revision`: the page directly before and directly after the import. Compare `previousRevision` with the page that you read, and send `revision` as `expectedRevision` of the next operation.

A dry run returns no transaction and no warnings.

From 1.17.1, an operation request and an operation batch take an optional `pageId`. One batch changes one page. Without `pageId`, the operation changes the page of the layers that it names, or the root page. The response has `pageId` when the request named a page or the project has more than one page. `version` is the version of that page. The undo and redo response also has `pageId` for a project with more than one page. Undo and redo take no `pageId`. `POST .../assets?pageId=` adds the asset to the asset list of that page.

An export request has this shape. Every field is optional:

```json
{
  "name": "deck",
  "scale": 1,
  "colorSpace": "srgb",
  "format": "pdf",
  "pages": "deck:1-3,5",
  "print": false,
  "pdfMode": "vector",
  "pageSize": "a4"
}
```

- `format` is `png` (the default), `svg`, `pdf`, `jpeg` (or `jpg`), or `webp`.
- `quality` is the JPEG quality, 1 to 100. The default is 90.
- `pages` selects pages of a page set. The file goes to the `exports/` directory of the project in the URL.
- `pageId` selects one page of the project, in every format (1.17.1). Without it, a PDF holds all pages of the project in order, and the other formats hold the root page. If the root page is not in the page list, they hold the first page of the list. Do not use `pageId` with `pages`.
- `pageNumbers`, for example `"1,3-5"`, or `pageIds`, a list of page IDs, selects some pages of the project (1.17.3). `expectedPages` refuses a page list that changed. `separateFiles` writes one image file for each page. See [Selected pages](paint-and-rendering.md#selected-pages).
- `expectedPages` with `pages` (1.17.9) has all project IDs of the page set, in order, also when `pages` selects some of them. If the page set changed, the export is refused with `pageListChanged`. The server checks the set again before it writes the file. The CLI and MCP do not have this.
- `print` adds trim and bleed boxes and crop marks. PDF only.
- `pdfMode` is `raster` (the default) or `vector`. PDF only. A vector PDF reports each rasterized layer as a `pdfVectorFallback` warning. See [Vector PDF](paint-and-rendering.md#vector-pdf).
- `pageSize` is `canvas` (the default), `a4`, `a3`, or `letter`. PDF only. See [PDF page size](paint-and-rendering.md#pdf-page-size).
- A request with `pdfMode` or `pageSize` and a format other than `pdf` is refused with `pdfModeNeedsPdf` or `pageSizeNeedsPdf`. An unknown value is refused with `pdfModeNotSupported` or `pageSizeNotSupported`. The engine writes no file.

The response has `path`, `bytes`, `hash` (1.17.3), `width`, `height`, and `warnings`. `hash` is `sha256:` and the SHA-256 of the file. A page-set export also has `pages`, the number of pages. `width` and `height` are the pixel size of the first page.

A request with `pageNumbers`, `pageIds`, `expectedPages`, or `separateFiles` also gets `pages` and `pageIds`, the IDs of the exported pages in order. An export of a page set has `pages` only. With `separateFiles`, `files` has one entry for each file: `page`, `pageId`, `path`, `bytes`, `hash`, `width`, and `height`. Then `path`, `hash`, `width`, and `height` are of the first file, and `bytes` is the sum. Each warning has the `pageId` of its page.

```sh
curl -X POST -H 'Content-Type: application/json' \
  -d '{"format":"pdf","pages":"deck","name":"deck"}' \
  http://127.0.0.1:8787/api/projects/cover/export
curl -o deck.pdf http://127.0.0.1:8787/api/projects/cover/exports/deck.pdf
```

### Review an export

`POST /api/projects/{id}/export-review` (1.17.9) takes the same body as the export. It answers what the export would report, and it writes nothing.

```json
{
  "pages": [
    {
      "project": "deck",
      "pageId": "doc_01M8HD41MVVXZGC24NRV1NVJS1",
      "number": 1,
      "revision": "2-f7ab3ec3c3d71dae",
      "warnings": [
        {
          "code": "contentOutsideMargins",
          "message": "...",
          "layerId": "layer_01M8HD41N6X9RZW6R2D0Y5S1TD",
          "layerName": "Title",
          "details": { "sides": ["left"] }
        }
      ]
    }
  ]
}
```

- `pages` has one entry for each page of the export, in its order. `number` is the number of the page in the project or in the page set. `revision` names the content that was checked.
- `warnings` has the warnings of the export for this page. `layerName` is the name of the layer, or the start of the text of a text layer. `details` has the values of the message. The numbers in `details` are texts.
- `refusal` on a page says why the export refuses this page. It has `code`, `message` and `details`, and `layerId` and `layerName` when one layer applies. The other pages still have their entries.
- `refusal` beside `pages` says why the export refuses all pages together, for example because of the pixel limit of a PDF.
- A request that the export refuses before it reads a page, for example with an unknown page, gets the same error from the review.
- A review does not have the `lockReclaimed` warning. It is about the export itself, and a review does not lock the project.
- With `pageId` alone, `number` is the number of the page in the project. The export counts only its own pages, so its message for the same page says page 1.

For what a review does not find, see [Review an export before you write it](paint-and-rendering.md#review-an-export-before-you-write-it). The CLI and MCP have no review.

### Pages

`GET /api/projects/{id}/pages` lists the pages in order:

```json
{
  "root": "doc_01M8HD41MVVXZGC24NRV1NVJS1",
  "pages": [
    { "pageId": "doc_01M8HD41MVVXZGC24NRV1NVJS1", "width": 1080.0, "height": 1350.0, "version": 4, "revision": "6-1f0c93a27be4d58e", "layers": 3 },
    { "pageId": "doc_01M8HD5T0C6J1Q8W3B2N4D7E9F", "width": 1080.0, "height": 1350.0, "version": 0, "revision": "0-9a41c7e05b3f62d8", "layers": 0 }
  ],
  "canUndo": true,
  "canRedo": false
}
```

`missing` lists the pages that the project names but does not have. `name` is the document name of a page, when it has one.

`revision` names the content of a page (from 1.17.2). It is an opaque text: compare it for equality only. It changes with each change of the page. It never comes back for other content. A `version` can come back: an undo and a new edit give the same `version` to other content. To find out whether an image of a page is old, compare `revision`. To protect a write, send `expectedVersion`, and from 1.17.5 also `expectedRevision`.

From 1.17.7, the page list also has `undoStep` and `redoStep`: the step that undo takes back next and the step that redo brings back next. `null` says that there is none.

`POST /api/projects/{id}/pages` applies one page change. `action` is `insert`, `insertImages`, `duplicate`, `move`, `remove`, or `removeUnchanged` (1.17.7). See [Page changes](document-model.md#page-changes).

```json
{
  "action": "insert",
  "at": 1,
  "expectedPages": ["doc_01M8HD41MVVXZGC24NRV1NVJS1"],
  "actor": { "kind": "agent", "name": "my-agent" },
  "dryRun": false
}
```

HTTP ignores a field that it does not know. For example, a change with `dry_run` in place of `dryRun` is made. Read `dryRun` in the response.

The response has `dryRun`, `transaction`, `pageIds`, and `pages`. `pageIds` lists the new pages, or the page that the change moved or removed. `pages` is the page list after the change. A dry run has no `transaction`. A dry run of an insert has no new page IDs. A change sends a `workspace` event. See [Page errors](document-model.md#page-errors) for the refusals.

`GET .../exports/{file}` serves the `.png`, `.svg`, `.pdf`, `.jpg`, and `.webp` files of the `exports/` directory, with the media type of the format. A JPEG export is always `<name>.jpg`. From 1.17.3, the `x-assemblash-hash` header holds the hash of the bytes, in the form of `hash` in the export response. A later export with the same name replaces the file, so compare the two. See [Output files](paint-and-rendering.md#output-files).

`POST .../variants` takes `variants` or `csv`, and `scale`, `format`, `quality`, `name`, `preview`, `pdfMode`, and `pageSize`. A `pdf` batch writes one PDF with one page for each variant. A vector PDF batch has `warnings` in the response. See [Variants](paint-and-rendering.md#variants).

### Undo or redo one step

From 1.17.7, `undoStep` and `redoStep` describe a step:

```json
{
  "transaction": "txn_01M8HD41NJJ2A3QZEM91GQC3H0",
  "operation": "update",
  "pageId": "doc_01M8HD41MVVXZGC24NRV1NVJS1",
  "actor": { "kind": "agent", "detail": "poster-agent" }
}
```

- `transaction` names the step. For an edit, it is the `transaction` that the edit answered.
- `operation` is the name of the operation, `batch`, or a change of the page list, such as `removePage`. A batch can also have a `label`. `operation` is absent when the server does not know it.
- `pageId` is the page that the edit changed. It is absent for a change of the page list.
- `actor` is for display only. Do not use it for access control.
- `request` is there only when you look for a write of your own. See below.

Send the transaction to undo or redo this step, or none:

```json
{ "actor": { "kind": "human" }, "expectedTransaction": "txn_01M8HD41NJJ2A3QZEM91GQC3H0" }
```

When another step is next, the server answers `409` with `historyStepChanged` and changes nothing. Read the page list again. Do not send the request again without the check. Do not send `expectedTransaction` and `agentTransaction` together. A server before 1.17.7 refuses `expectedTransaction` with `400` and changes nothing. A request without it works as before.

A write can be saved although its answer is lost. To find such a write again:

1. Send the header `x-assemblash-request` with each write, upload, undo and redo. The value has 1 to 64 ASCII letters, digits or hyphens. The server ignores each other value. Use a new random value for each write, and tell it to no other client.
2. When an answer is lost, read the page list with the header `x-assemblash-find`. It takes a maximum of 100 values with commas between them. Undo and redo take it too.
3. When one of these writes made the `undoStep` or the `redoStep`, this step has the value in `request`.

When the same request comes again, with the same address, value and content, the server changes nothing. A browser can send a request again by itself when the connection closes. So never use one value for two different writes. These rules apply:

- The server gives the first answer again. It has two memories for this, one for uploads and one for all other writes. Each one keeps the last 100 successful answers, up to 8 MB together. It gives an answer only while the project has the change, and only to a request with the same `x-assemblash-find`.
- When the server cannot give the first answer, it answers `409` with `requestRepeated`. The first request can have changed the project. Read the project. Then send the change with a new value, if it is not there.
- The server forgets a refused request and a dry run, because they changed nothing. It knows each other request until it stops, also when the answer was a `500`. This list has no limit. Each request in it takes 32 bytes and a small addition for the list.
- A request without `Content-Length` has no such protection. A write of more than 2 MB also has none. For an upload, the limit is the largest size of a file.

The server shows a value only to a request that names it. It keeps the last 10 000 values of each project in memory, until it stops. The MCP tools do not have these headers.

The HTTP page list has `allSteps` when the request is `GET /api/projects/{id}/pages?allSteps=true`. It has the transaction of each step that undo and redo can reach. The order has no meaning. Read it one time to know which steps are older than your work: a step that is not in it came later. Do not compare the times in the transactions for this, because the clock of a computer can go back. A server before 1.17.7 has no `allSteps`.

From 1.17.7, the HTTP answer of undo and redo has `revision`, `undoStep` and `redoStep`. The answer of the MCP tools does not have them: read `list_pages`. The `transaction` of an answer names the undo itself, and not a step. Do not send it as `expectedTransaction`.

The CLI commands `undo` and `redo` have no option for this check.

### Project gallery

Use `GET /api/projects` to list projects without opening them.
The response contains the arrays `projects` and `unreadable`.
Each unreadable project has an `id` and a `reason`.
Display the reason as text.

From 1.16.3, the list adds four fields to each readable project.
The fields `id`, `name`, `documentId`, `version` and `layers` keep their meanings.
The layer count includes nested layers.

| Field | Meaning |
| --- | --- |
| `width`, `height` | Canvas dimensions in pixels. The values can include fractions. |
| `modifiedMs` | Modification time of `document.json` in milliseconds since the Unix epoch. An unknown time is `null`. |
| `isTemplate` | The document has at least one slot. |

Use the following optional parameters. The server applies the filters and sort order before the limit.

| Parameter | Meaning |
| --- | --- |
| `query` | Find this text in a project ID or name. The search ignores case. |
| `templatesOnly` | Set `true` to list only templates. The default is `false`. |
| `sort` | Use `modified` for newest first, with unknown times last. Use `name` for the display name or ID. The ID determines the order of equal values. |
| `limit` | Maximum number of readable projects. The default is 200. |

Specify `sort` to get the same order with or without the workspace index.
The server searches unreadable projects by ID. The template filter and limit do not remove unreadable projects.

```http
GET /api/projects?limit=201&sort=modified
GET /api/projects?query=card&sort=name&templatesOnly=true&limit=201
GET /api/projects/cover/thumbnail.png?view=gallery
GET /api/projects/cover/thumbnail.png?view=tab
```

The gallery request returns a PNG with a maximum size of 320 × 320 pixels.
The tab request limits each side to 96 pixels.
Both requests keep the aspect ratio. They do not enlarge a small canvas.
They read the open document or the saved project without taking a project lock.
They do not clear a lock recovery notice.
The response has `Cache-Control: no-store`.
The server can reuse a preview if the document, fonts and assets still match.

Use `view=gallery` only with a server that supplies the gallery fields.
An older server can ignore `view` and open the project for writing.
Without `view`, the thumbnail keeps its original maximum width of 240 pixels.
The single-project summary and `GET /api/projects/recent` retain their previous fields.

### Preview parameters

`GET /api/projects/{id}/preview.png` renders the document to a PNG. Every parameter is optional.

| Parameter | Meaning |
| --- | --- |
| `scale` | The number of pixels for each document unit. The default is `1`. |
| `only` | A comma-separated list of 1 to 100 layer IDs. The image shows only these layers, on a transparent canvas. |
| `exclude` | A comma-separated list of 1 to 100 layer IDs. The image shows the canvas without these layers. Do not use `exclude` with `only`. |
| `x`, `y`, `w`, `h` | A region of the canvas, in document units. From 1.16.1. |
| `encode` | `fast` selects fast PNG compression. From 1.16.1. |
| `pageId` | The page to render, in a project with more than one page. The default is the root page. From 1.17.1. |

`preview.svg`, `text-layout`, and `overlaps` also take `pageId`. `thumbnail.png` always shows the root page.

From 1.17.2, the response header `X-Assemblash-Revision` holds the `revision` of the page that the image shows. See [Pages](#pages).

The server ignores a parameter that it does not know. The reference editor sends `v` with the document version, so that a browser does not show an old image.

Without `x`, `y`, `w`, `h`, and `encode`, the PNG has the same bytes as the PNG export at that scale.

**Whole canvas.** Without a region, the image is the whole canvas. From 1.16.1, the image has these limits:

- Each side is not larger than 16384 pixels.
- The image has not more than 128,000,000 pixels (128 megapixels).

The limits are on the image, not on `scale`. A small canvas can have a `scale` of more than 32. The server refuses a larger image with `previewTooLarge` before it renders.

From 1.16.1, the region parameters and `encode` are a stable part of the HTTP API.

**Region.** Send `x`, `y`, `w`, and `h` together. The answer is the PNG of that region only. Its size is `round(w × scale)` by `round(h × scale)` pixels. Use a region to show a part of a large canvas at a high scale.

- Each value is a finite number. `w` and `h` are greater than 0. `x` and `y` are not negative.
- The region is inside the canvas: `x + w` is not more than the canvas width, and `y + h` is not more than the canvas height.
- `scale` is not more than 32.
- The image is not larger than 4096 by 4096 pixels, and not smaller than 1 by 1 pixel.

A region shows the same picture as the same rectangle of the full preview at that scale. Make `x × scale` and `y × scale` whole numbers. The region then starts on a pixel of the full preview.

The pixels of a region are not always the same bytes as the pixels of the full preview. The renderer clips each shape to the image that it draws, and a clipped curve gets other edge pixels. Thus a small number of pixels on the edge of a curved shape or a glyph can differ. The tests of the renderer measure the difference on the reference documents:

- At most 0.25 % of the pixels of a region differ by more than one colour level of 255. The tests permit 1 %.
- The mean difference is at most 0.11 colour level. The tests permit 0.25.
- A region that has only shapes on whole pixels has the same pixels as the full preview. This includes a region near a blur or a shadow.

**Blurs, shadows, and nested groups.** The renderer draws each layer that has an opacity below 1, a blend mode, a clip, or an effect into an image of its own. It limits that image to 5 times the width and 5 times the height of the image that it renders. In a small region, that limit can remove pixels that a blur or a shadow reads. It can also remove a layer that is inside two or more such layers.

The server checks each region request for this. When it is necessary, the server renders a larger area and sends only the region. The answer has the size that you requested. Such a request takes more time. The larger area has a maximum of 4096 by 4096 pixels.

If no area inside that maximum gives the correct pixels, the server answers `previewTooLarge`. It does not send an image with incorrect pixels. This can occur at a high `scale` in these conditions:

- The region is near a blur or a shadow that has a very large radius.
- The region is in a layer that is inside two or more groups or clips, and the region is far from the top left corner of those groups.

Then use a lower `scale`, a larger region, or the full preview.

**Encoding.** `encode=fast` gives the same pixels and the same metadata in a larger file. The server makes the file in less time. Use it for an image that a person looks at on a screen. Do not use it when you compare the bytes with an export.

```sh
curl -o part.png   'http://127.0.0.1:8787/api/projects/cover/preview.png?scale=4&x=200&y=100&w=350&h=225&encode=fast'
```

A refusal has status `400`:

| Code | Cause |
| --- | --- |
| `invalidPreviewRegion` | A region value is absent, is not a finite number, or is out of range. Or the region is not inside the canvas, or it is smaller than one pixel. |
| `invalidPreviewEncoding` | `encode` has a value that is not `fast`. |
| `previewTooLarge` | With a region, `scale` is more than 32, or the image is larger than 4096 by 4096 pixels, or the correct render of the region needs an area larger than 4096 by 4096 pixels. Without a region, a side of the image is larger than 16384 pixels, or the image has more than 128,000,000 pixels. |
| `invalidPreviewFilter` | `only` and `exclude` are used together, or a list has 0 or more than 100 layer IDs. |

The server keeps the parsed document and the last previews in memory. It keeps at most 4 parsed documents and 64 MiB of previews. A request that the server answered before gets the same bytes again in less time. A change to the document, to a font, or to an asset file gives a new render. The server removes these items when the project closes.

The server renders at most 2 previews at the same time. One more preview request waits until a render is complete. A request that the server answered before does not wait. If a client closes the connection while its request waits, the server does not render that request.

A render uses more memory than its image. The image of each layer that has an opacity below 1, a blend mode, a clip, or an effect can be 25 times as large as the image of the render. An image of 4096 by 4096 pixels is 64 MiB, and one such layer that covers it adds 1,600 MiB.

An error has one envelope. The common codes are:

```json
{ "error": { "code": "versionConflict", "message": "...", "details": {} } }
```

- `400` for a malformed request.
- `401` for a missing or wrong token.
- `409` for `versionConflict` or `projectLocked`.
- `409` with `historyStepChanged` (from 1.17.7) when the step to undo or redo is not the one in `expectedTransaction`. `details` has `expected` and `actual`. `actual` is `null` when there is no step.
- `409` with `requestRepeated` (from 1.17.7) when the server got the same request before and cannot give its answer again. This request changes nothing.
- `409` with `projectFilesChanged` (from 1.17.5) when another program changed the files of an open project. From 1.17.7, the engine compares the document and the history of the first page with its own before each use. It looks at the size, the times and the number of the files, and reads the content when they are different. On Windows, it looks at the size and the time of the last write only. It reads the other pages from the disk for each edit. It changes nothing. Read the document or the page list again. The engine then opens the files that are there. Before 1.17.7, the engine saw this only after a failed write.
- `409` with `folderReplaced` (from 1.17.7) when the path of the workspace leads to a different folder than at the start. The engine changes nothing. Put the folder back, or start Assemblash again.
- `409` with `projectReplaced` (from 1.17.7) when the folder of an open project was replaced, for example by a backup. The engine changes nothing. Read the document or the page list again. The engine then opens the new folder. The earlier changes are in the old folder.

  The engine examines the folder before it writes projects, exports, settings, fonts or the tab list. For an export, it examines the workspace folder and the project folder again directly before the files get their names. It examines folders on ext2, ext3, ext4, Btrfs, XFS, F2FS, ZFS, bcachefs, tmpfs, APFS, HFS+ and a local NTFS disk. A different file system, such as a network share, FUSE or an overlay, can change the number of a folder. There is no check of the folder there. Do not replace the workspace folder or a link to it while Assemblash runs. Stop Assemblash first.
- `500` with `saveUncertain` (from 1.17.5) when the disk did not confirm an edit and the engine could not take it back. The edit may have been saved. Do not send it again. Open the project again and read it first.
- `409` for a project name that is not free: `projectExists` when a project has it, or `projectNameNotFree` when its folder has other files. `details` has the `id` and the `reason`: `leftovers`, `unfinishedCopy`, `claimed`, or `notEmpty`. Choose another name.
- `404` for `pageSetNotFound` or `noSuchPage`.
- A page refusal, such as `pageListChanged`. See [Page errors](document-model.md#page-errors).
- `409` for an export that cannot write to its place: `exportOutsideProject`, `exportOverProjectFile`, or `exportOverSpecialFile`. MCP also gives `exportExists`. See [Output files](paint-and-rendering.md#output-files).
- `422` for `operationRefused`, `renderFailed`, `colorSpaceNotSupported`, an export refusal such as `lossyWebpNotSupported`, or a page-set refusal such as `pageSetLoop`. See [Refusals](paint-and-rendering.md#refusals).

An error about a file that the engine cannot read or write names the project, not a path of the server. From 1.17.3, `details` can have `project`, `pageId`, and `path`. `path` is relative to the project folder. This also applies to MCP. The CLI shows the full path.

## MCP

The editor process serves MCP. An agent that connects to it works on the same open projects as the person. Each project has one lock. The editor shows the agent's changes without a reload.

Open **Home**. Select **Copy MCP config** to copy the JSON configuration.
For Codex or a server URL, select **Connection instructions**.
The dialog shows the executable path and the workspace path.
The configuration does not contain an access token.

```json
{
  "command": "C:\\Users\\you\\Downloads\\assemblash-<version>-windows-x86_64.exe",
  "args": ["mcp"]
}
```

```toml
[mcp_servers.assemblash]
command = '/Users/you/Downloads/assemblash'
args = ['mcp']
```

Use the full path of the executable. A downloaded binary is not on your `PATH`. Use the bare name `assemblash` only when a package or `cargo install` put the executable on your `PATH`. On macOS or Linux, the full path has the form `/Users/you/Downloads/assemblash`. Add `"--workspace", "<path>"` to `args` when the editor uses another workspace.

`assemblash mcp` finds the editor on the same workspace and sends the agent's requests to it. It opens no project itself while the editor runs, so it cannot lock you out of a project. When no editor runs, it serves the workspace itself. It checks about once a second. If the agent starts first, it releases its projects when the editor starts. It moves back when the editor stops. From 1.17.11, this is the same for an agent that sends no `initialize` (protocol 2026-07-28). A request in progress at the move can fail. When the answer to a change does not arrive, the relay says that it is not known if the change was made. Then read the project, or the list of projects or fonts, before you send the request again.

Clients that take a URL can connect to `http://127.0.0.1:8787/mcp` (Streamable HTTP). Use the command form when the client supports it. The editor uses another port when 8787 is in use, and the command finds the editor on any port.

The relay obeys these rules:

- It uses the server that the workspace records. It does this only when the address is loopback and the server confirms the same workspace. It ignores a record for another workspace.
- An editor before 1.17.7 can give a relative path for its workspace. The relay cannot know which folder that is. It then refuses each request and changes nothing. Stop that editor. Then start the editor of 1.17.7, or start the older editor with the complete path of the workspace.
- From 1.17.7, the relay and the editor keep to the folder that they started in. When a link has a new target or another folder has the name now, the program that sees it refuses each request and says that the folder was replaced. The HTTP code is `folderReplaced`. Nothing changes. It continues when the path leads to its folder again. To work in the new folder, start the editor and the agent again. When only one of the two sees a different folder, the agent gets the refusal too.
- An editor before 1.17.7 follows a link that has a new target. The relay asks such an editor for its workspace before each request. A link that changes after this question is not seen.
- When the editor does not confirm its workspace, the relay asks again about once a second.
- It sends the workspace access token when the workspace has one. It reads the token at its start. After you set or change the token, start the agent again too.
- A server bound to a wider address is not recorded. Connect to its URL directly, with the token.
- The editor ends an MCP session after five minutes without activity. The relay starts a new session. A client that connects to the URL directly must start a new session.
- The project that `open_project` selects is kept in the session. The selection ends when the editor starts or stops, and when an idle session ends. Give `project` in each call.
- It forwards requests and answers. It does not open the optional event stream for server-started messages. The Assemblash server sends no such messages today.

Add `--project /path/to/project` to serve one project instead of the workspace. This mode does not look for a running editor.

The server has read tools for documents, layers, validation, history, and rendered previews. The tools that change a document have a dry run, a version check, a protection check, and an undo transaction ID. `change_pages` has a dry run and `expectedPages`, but no `expectedVersion`. `add_chart_layer`, `add_qr_layer`, `add_table_layer`, and `regenerate_layer` have no dry run. They have `dryRun` in the schema and refuse it.

From 1.17.10, `fill_template` is one step for all slots. If one slot is refused, no slot changes. One undo takes back all of them. The version increases by one. A valid call without values makes no step, and the version stays the same. When `expectedVersion` is not the version of the page, the call is refused and nothing changes. The earlier releases made one step for each slot, and a call with `expectedVersion` stopped after the first slot.

These tools have no `dryRun`, no `expectedVersion`, and no undo: `create_project`, `delete_project`, `duplicate_project`, `export_document`, `import_asset`, `install_font_pack`, `remove_font_family`, `rename_project`, and `render_variants`. They do the action at once.

From 1.17.9, the MCP server refuses these calls and says that nothing was changed:

- A call with `dryRun` to a tool in this list, or to one of the four tools for generated layers. The values `false` and `null` do not ask for a dry run. The read tools ignore `dryRun`. From 1.17.11, `open_project` refuses it, because it selects the project for the next calls.
- `change_pages` with `dryRun` in `change`. Put it beside `change`.
- `delete_project` and `rename_project` with `expectedVersion`. These tools do not check a version.
- Another spelling of `dryRun`, `expectedVersion`, `expectedRevision`, or `expectedTransaction`, for example `dry_run`, when the tool knows the correct name. The refusal gives the correct name. Another spelling has other letter case, or other characters that are not letters or digits, for example `dry-run`.

Omit `dryRun` when you do not want a dry run. `duplicate_project`, `import_asset`, and `change_pages` refuse each argument that they do not know, also with the value `false` or `null`. A tool that has `dryRun` in its schema refuses `null` for it.

From 1.17.11, the MCP server also refuses these calls and says that nothing was changed:

- A call that has the same name two times in one object, also with equal values. Earlier, only the last one counted.
- A guard that the tool does not check, for example `expectedVersion` for `export_document`, or `expectedRevision` for `move_layer`. The guards are `dryRun`, `expectedVersion`, `expectedRevision`, `expectedTransaction` and `expectedPages`. A guard in one of the `variants` of `render_variants` is refused too. The value `null` asks for nothing. The read tools ignore a guard.
- A guard beside `arguments`, beside `params`, or directly in a `_meta` or a `task` there. Put it in `arguments`. The read tools ignore it.
- The target of the call beside `arguments` or beside `params`, for example `project`, `pageId` or `layerId`, when the tool knows this argument. This applies also to the tools that only read, for example `list_layers` with `project` beside `arguments`.
- A guard or a target directly in an object that the tool does not know, for example `"options": {"dryRun": true}`. The rules are the same as beside `arguments`.

A guard or a target in one of these places is permitted when `arguments` has the same value under the name that the tool knows. A target that the tool does not know is permitted too, because it has no meaning there.

These places are not checked: an object in a list that the tool does not know, an object in an object that the tool does not know, a text with JSON in it, `inputResponses` and `requestState` beside `arguments`, and the objects that have your data, such as `value`, `values`, `properties` and `metadata`. In `_meta` beside `params` or beside `arguments`, and in a `task` beside `arguments`, only a guard is checked, and not a target such as `project`, `pageId` or `layerId`. A `_meta` in `arguments` is an object that the tool does not know, so its guards and its targets are checked. What is not checked has no effect.

An earlier version ignored most of these arguments and did the action. When the running editor is older, the relay refuses these calls.

After an update, start your agents again, and not only the editor. An agent starts `assemblash mcp`, and this relay keeps its version until the agent starts it again. An earlier relay sends only the last one of two equal names to the new editor, so the editor cannot refuse the call. An earlier relay also loses an agent that sends no `initialize` when the editor starts.

From 1.17.10, the relay also refuses a `fill_template` of more than one slot and an `export_document` with `pages` when the running editor is older than 1.17.10. Nothing is changed then. Start the editor again with the new version.

| Tool family | Examples |
| --- | --- |
| Projects | `create_project`, `list_projects`, `duplicate_project`, `rename_project`, `delete_project` |
| Pages of a project | `list_pages`, `change_pages` |
| Page sets | `list_page_sets`, `get_page_set` |
| Layers | `add_text_layer`, `add_shape_layer`, `add_svg_layer`, `update_layer`, `set_layer_box`, `insert_layer_tree` |
| Rendering and export | `render_document`, `export_document` |
| Analysis | `find_overlaps`, `list_capabilities` |
| Fonts | `list_fonts`, `install_font_pack`, `remove_font_family` |

In the `insert_layer_tree` input schema, the `children` of a group is an untyped object. Each child has the same layer shape as an item of `layers`. A group can hold more groups. This prevents a schema that refers to itself, which some MCP clients refuse.

`create_project` creates a project. These tools have behaviour that their names do not tell:

- `set_layer_box` sets absolute position, size, and rotation in one undoable change.
- `apply_operations` applies 1 to 500 operations of the operation schema in order, as one change with one undo step. It takes `label` (1 to 120 characters) and `operations`, and the usual `expectedVersion` and `dryRun`. From 1.17.5, it also takes `expectedRevision`. If one operation is refused, nothing changes. `created` lists the new layer ids in order. The HTTP route with the same limits is `POST /api/projects/{id}/operation-batches`.
- `add_shape_layer` and `add_image_layer` take optional `clip` and `effects`, with the same values as `update_layer`. The create and the update are one change.
- `import_asset` imports an image or an SVG from `filename` and `dataBase64` (standard base64). The message has a size limit. Through a running editor or `/mcp`, the limit is 4 MiB, so the file must be smaller than 3 MiB. With `assemblash mcp` and no editor, the limit is 16 MiB, so the file must be smaller than 12 MiB. An SVG can have at most 4 MiB. For a larger image, use the command `assemblash add-image` or `POST /api/projects/{id}/assets`. `import_asset` returns the asset id for `add_image_layer` or `add_svg_layer`. It uses the same rules as `POST /api/projects/{id}/assets`, and it sanitizes an SVG. It takes no path. The import is not an undo step.
- `add_svg_layer` draws an imported SVG asset.
- `render_document` returns the vector render of the document as text.
- `find_overlaps` returns the same pairs and order as the CLI and the HTTP API.
- `update_layer` sets `lineHeight` and the other text properties.
- `add_shape_layer` takes `path` for a path and `markerStart` and `markerEnd` for a line. `update_layer` replaces the geometry with `shape` and `path`, and sets the line markers.

`export_document` returns the same `warnings` array as the other interfaces. It refuses to replace a file of the same name unless the call passes `overwrite`. It takes an optional `colorSpace`. Only `srgb` is accepted.

`export_document` also takes `format`, `quality`, `pages`, `print`, `pdfMode`, and `pageSize`, with the same rules as HTTP. From 1.17.3, it takes `pageNumbers`, `pageIds`, `expectedPages`, and `separateFiles`. With `separateFiles`, one file name that exists stops the full export, unless the call passes `overwrite`. A page-set export writes to the exports of `project`. That project does not have to be a page of the set. `render_variants` takes `format`, `quality`, `name`, `pdfMode`, and `pageSize`, and `variants` or `csv`.

```json
{ "project": "cover", "format": "pdf", "pages": "deck:1,3", "name": "deck" }
```

`add_chart_layer`, `add_table_layer`, and `add_qr_layer` make a generated layer from a spec, and `regenerate_layer` makes it again. The HTTP routes are `POST /api/projects/{id}/generated-layers` and `PUT /api/projects/{id}/generated-layers/{layer}`. See [charts-tables-and-qr.md](charts-tables-and-qr.md).

`list_pages` returns the same JSON as `GET /api/projects/{id}/pages`. `change_pages` takes `change`, with the same `action` values as `POST /api/projects/{id}/pages`, and `expectedPages`, `dryRun`, and `actor`. Send `expectedPages` as `list_pages` returned the page IDs. Then a page list that another client changed is refused with `pageListChanged`. From 1.17.7, `list_pages` also has `undoStep` and `redoStep`, and the action `removeUnchanged` removes a page only while its content is the content that you read.

From 1.17.1, every change tool takes an optional `pageId`, with the same rules as HTTP. The result has `pageId` when the call named a page or the project has more than one page. `get_document_state`, `list_layers`, `get_layer`, `get_canvas_preview`, `render_document`, `find_overlaps`, and `export_document` also take `pageId`. `get_layer` without `pageId` finds the layer on any page. `import_asset` takes `pageId` to add the asset to that page. `add_chart_layer`, `add_table_layer`, `add_qr_layer`, and `regenerate_layer` refuse a page that is not the root page with `pageNotSupported`. `get_history` and `validate_document` use the root page.

`list_page_sets` and `get_page_set` only read. `get_page_set` returns the same JSON as `GET /api/page-sets/{name}`. A server started with `--project` has no page sets.

A change to a text layer reports the same warnings immediately, in the `warnings` field of the result. An agent cannot see its own render. Thus the agent learns three things at once: the text does not fit its layer box, a word was split, or another layer covers the text.

The top bar shows the connected agents and the active tool.
Select the agent indicator to open **Activity**.
The editor uses the MCP client name when a hosted write has no explicit actor label.
`get_document_state` answers with the `revision` of the page from 1.17.5. `update_canvas` and `apply_operations` take it as `expectedRevision`. From 1.17.7, `add_chart_layer`, `add_table_layer`, `add_qr_layer` and `regenerate_layer` take it too. From 1.17.11, each other tool that writes refuses `expectedRevision`. `create_project`, `export_document`, `render_variants`, and the font tools refuse `expectedVersion`. Earlier, these tools ignored it. When the running editor is too old for a check, the MCP server refuses the call and names the version, and nothing changes.

MCP undo and redo check `expectedVersion` when you supply it. From 1.17.7, they also take `expectedTransaction`: the `transaction` of the step in `undoStep` or `redoStep` of `list_pages`. When another step is next, the tool refuses, and nothing changes. Both checks also apply to a dry run.
The MCP server provides 65 tools.

For agents that work in a checkout of this repository, the skill is `skills/assemblash/SKILL.md`. It explains the document-first workflow and the guarantees that an integration must keep.

### What the tools return

From 1.16.0, `get_document_state`, `get_history`, and `list_presets` advertise no output schema. These schemas were the largest part of the `tools/list` answer. The tools still return structured content, as below. The document schema is `GET /api/schema/document`.

`get_document_state` returns `project`, `version`, and `document`. The layers are in `document.layers`, not at the top level. A group keeps its child layers in `children`.

```json
{
  "project": "demo",
  "version": 1,
  "document": {
    "schemaVersion": 1,
    "id": "doc_01M8HD41MVVXZGC24NRV1NVJS1",
    "version": 1,
    "canvas": { "width": 400.0, "height": 200.0, "background": "#ffffff" },
    "assets": [],
    "layers": [
      {
        "id": "layer_01M8HD41NJWXHHV8XD1T99BAQR",
        "name": "Box",
        "transform": { "x": 20.0, "y": 20.0, "width": 100.0, "height": 50.0, "rotation": 0.0 },
        "opacity": 1.0,
        "visible": true,
        "locked": false,
        "protected": false,
        "readOnly": false,
        "blendMode": "normal",
        "effects": [],
        "type": "shape",
        "shape": { "kind": "rect", "cornerRadius": 0.0 },
        "fill": "#3366ff"
      }
    ]
  }
}
```

Each change tool returns a `WriteOutcome` with these fields:

- `version`: the document version after the change. A dry run does not change it.
- `dryRun`: `true` when the call only reports what it would do.
- `transaction`: the ID of the undo step. A dry run has no `transaction`.
- `created`, `changed`, `removed`: layer IDs. The ID of a new layer is `created[0]`.
- `warnings`: the same codes as an export, for the layers that the change touched. The field is absent when there is no warning.

This is the result of `add_shape_layer` for the layer above:

```json
{
  "version": 1,
  "dryRun": false,
  "transaction": "txn_01M8HD41NJJ2A3QZEM91GQC3H0",
  "created": ["layer_01M8HD41NJWXHHV8XD1T99BAQR"],
  "changed": [],
  "removed": []
}
```

Send the next change with `expectedVersion` set to `version`.

## History and safety

Every change uses the same transactional operation layer. A refused operation does not change the document. The history records each successful operation with its actor and transaction ID. You can undo and redo it, also after a restart.

- Expected-version checks stop a stale client from overwriting newer work.
- A dry run shows what a supported operation would do without committing it.
- The engine enforces `locked`, `protected`, and `readOnly` layers.
- Project and asset paths stay inside the configured filesystem boundary.
- The engine sanitises an imported SVG before it enters the asset store.
- The editor puts every action in a queue. It does not discard fast actions. You can set the same property of the same layer again before the first change is sent. Then the editor sends only the newest value. The canvas shows your edit immediately. The engine render then replaces it with the exact pixels.

To see how long each interaction took, add `?perf` to the editor address. The editor shows the time in the queue, the run time, and the time until the exact preview appeared. A script can read the same numbers from `window.__assemblashPerf`.

## Locks and recovery

A process that stops unexpectedly can leave the lock file of a project behind. Assemblash then refuses to open the project until the lock is cleared.

- A person can clear the lock in the confirm dialog of the editor, or with `assemblash unlock`.
- `serve --reclaim-stale-locks` lets the server clear a stale lock automatically. `assemblash mcp` accepts the same flag. The double-click launch and `--friendly` do this without the flag.
- The server clears a lock automatically only when the lock names this computer and its process is not running. A lock from another computer, or from an older build that recorded no computer name, still needs a person.
- On a synchronized project folder, a process ID from another computer proves nothing.
- The server reports every automatic clear in the server log, in the editor, and as a `lockReclaimed` export warning.

Never delete a `.assemblash-lock` file while a process uses the project. A `projectLocked` refusal means that another process has the project open. Connect the agent to that editor. A CLI command sends its change to that editor. See [A project that is open in the editor](#a-project-that-is-open-in-the-editor).

## Self-hosting and tokens

`assemblash serve` listens on `127.0.0.1` and needs no configuration:

```sh
assemblash serve
```

A non-loopback bind refuses to start without an access token:

```sh
assemblash token show
assemblash serve --bind 0.0.0.0
```

`assemblash token show` prints the token and creates one if there is none. `assemblash token rotate` replaces it. `assemblash token clear` removes it, so only a loopback bind will start. The token lives in the workspace `config.toml`. There is no `--token` argument.

A client sends the token in an `Authorization: Bearer` header. The editor uses a host-only browser cookie that the server issues after a bearer request. An operation sent with that cookie must come from the same origin. The comparison is constant time. A request without the token, or with a wrong token, gets `401`.

A server on a loopback address with no token also protects itself from web pages in your browser. On every route, including `/mcp`, it refuses:

- a request whose `Host` is not `localhost`, `127.0.0.1`, or `::1`. This stops DNS rebinding, where a web page makes its own name point to your computer.
- a request from a web page on another origin (`Origin` header).

A client that is not a web page sends no `Origin`, so the second check does not affect it. A reverse proxy on the same computer that sends its public name as `Host` needs that name in `config.toml`:

```toml
allowed-hosts = ["assemblash.example.com"]
```

A server with a token does not do these checks. A web page cannot know the token.

The token authenticates requests. It does not encrypt traffic. Put Assemblash behind a TLS reverse proxy when it is reachable beyond a trusted network. See [DEPLOYMENT.md](../DEPLOYMENT.md) for Docker, Caddy, Traefik, nginx, and identity provider guidance.

`serve` also takes `--workspace`, `--port`, `--ui-dir`, and `--friendly`. `mcp` takes `--workspace`, `--project`, and `--reclaim-stale-locks`.

## Update checking

### Check and install from Studio

1. Open **Settings → Updates** in the local editor.
2. Select **Check now**. This request does not change the scheduled check preference.
3. Check the installed version, latest stable version and installation type.
4. To install the offered release, select **Update and restart** once.
5. Keep this browser tab open while Studio verifies the release and restarts the server.

You can cancel during the download. An interrupted or invalid download leaves the installed files in place.
Studio checks the release again before shutdown. It waits for edits and exports in the editor queue.
An unfinished edit, blocked browser storage or a busy project can prevent the restart.
Finish the edit or operation. Then select **Update and restart** again.

Studio saves open project IDs in the workspace.
The browser tab saves the view, selection, zoom, pan, canvas draft, styled text drafts and template values.
The browser checks the workspace, executable, version and restart identifier before it restores this view.
It removes the saved view after all projects reopen.

The replacement must start at the original local address. The supervisor checks the server before it accepts edits.
If startup fails, the supervisor restores the previous files and tries to start the previous version once.
If both starts fail, close other instances. Check the installation folder and its write permissions.
Keep any `.old` files until you recover the installation. Do not remove the workspace.

| Installation | Update method |
| --- | --- |
| Standalone executable | Studio or `assemblash upgrade` replaces the executable in its current directory. |
| Windows ZIP | Keep the complete ZIP contents together. The updater verifies and replaces the engine and launcher together. |
| Assemblash Setup | The same paired update applies. Repair an incomplete installation before you update. |
| Managed package | Use the package manager that owns this installation. |
| Explicit or hosted server | Contact the server owner. The editor cannot install a release. |

### Check and install from the CLI

- `assemblash upgrade --check` prints the installed and latest stable versions. It does not install a release.
- `assemblash upgrade` checks the release files against `SHA256SUMS` and replaces the selected installation.
  The command starts each new program with `--version` before it confirms the update.
  If a program cannot start or reports a different version, the command restores the previous files.
  Stop the editor first. Start it again after the command finishes. This command does not restart the editor.
- A later start or update can remove a confirmed `.old` file after both file hashes match the replacement record.
- Windows updates use the versioned `.exe` downloads. Linux and macOS updates use the matching `.tar.gz` archive.
  The updater reads the engine entry from the archive. It does not extract other files.

### Local server rules

`GET /api/update-status` reads the local cache. `POST /api/update-consent` updates the scheduled check preference.
The workspace stores `updateCheck = "off"` or `updateCheck = "notify"` in `config.toml`.
With consent, startup checks the release feed at most once in 24 hours. A scheduled check never installs files.
No update request includes project data. MCP does not check for or install releases.

The optional `studio` object reports the installation owner, update permission and current phase.
Only the local interactive editor with the embedded interface can use the following actions.
The server requires its own origin, a same-origin browser request and the matching `X-Assemblash-Update` action.
It refuses a token-protected instance, additional allowed hosts and an external interface directory.

| Action | JSON body | Result |
| --- | --- | --- |
| `POST /api/update-check` | `{}` | Refresh the stable release information. |
| `POST /api/update-install` | `version` and `requestId` | Stage a verified release for this installation. |
| `POST /api/update-cancel` | `requestId` | Discard the pending update. |
| `POST /api/update-restart` | `requestId` | Recheck the release and request a supervised restart. |

The browser creates a new 32-digit hexadecimal `requestId` for each attempt.
A staged update expires after two minutes. These requests accept no path, program, command or download URL.
## Stability and limits

Assemblash 1.x makes two compatibility promises. A document written by 1.0 stays readable by every 1.x release. A client written against the 1.0 operation API keeps working across 1.x. A change that breaks one of these promises needs a major release and a documented migration. New fields have default values, and unknown document fields stay in the document.

The core contains no AI image generator or AI provider adapter. Fourteen blend modes are supported, and `color-dodge` and `color-burn` are refused. Built-in authentication is one shared token. Accounts, roles, OIDC, SSO, TLS, and per-user audit identity belong in a reverse proxy. The editor is a reference client, not a complete professional design application.

## Related pages

- [Document model](document-model.md)
- [Text and fonts](text-and-fonts.md)
- [Paint and rendering](paint-and-rendering.md)
- [README](../README.md)
- [PRD](../PRD.md)
- [CHANGELOG](../CHANGELOG.md)
- [DEPLOYMENT](../DEPLOYMENT.md)
