# Document model

This page describes the document, the layer model, the project folder, the canvas, and the pages of a project.

## The document

A project holds one document in `document.json`. The document is a JSON object. From 1.17.1, a project can hold more pages. Each page is a document of this shape. See [Pages of a project](#pages-of-a-project).

| Field | Type | Meaning |
| --- | --- | --- |
| `schemaVersion` | integer | Schema version of the document. It is `1` for this release. |
| `id` | string | Stable document ID, `doc_<ULID>`. |
| `version` | integer | Number of mutations the document has had. Expected-version checks use it. |
| `name` | string or null | Human-facing name. It is not an identifier. |
| `canvas` | object | The surface that holds the layers. |
| `assets` | array | Imported files that image and SVG layers can use. |
| `layers` | array | The layer stack. The first layer is at the bottom. Array order is z-order. |
| `presets` | array | Named style bundles that the document offers. |
| `slots` | array | Named openings that make the document a template. |

The required fields are `schemaVersion`, `id`, and `canvas`.

The document keeps every field that this build does not know. This rule applies at every level, including inside `clip`, `crop`, `stroke`, `shape`, and the effect stack. A load and a save do not remove these fields. A new field has a default value.

## Project folder

A project is an ordinary folder. You can copy it, back it up, or give it to another person.

```text
my-project/
├── document.json
├── assets/
└── history/
    ├── journal.jsonl
    └── snapshots/
```

- `document.json` is the document. You can inspect it and edit it by hand.
- `assets/` holds imported files. Each file is named by the sha256 of its bytes.
- `history/journal.jsonl` is an append-only record. Each line is one operation, one batch, or one undo or redo record.
- `history/snapshots/` holds periodic copies of the document.
- A process writes `.assemblash-lock` in the folder while it uses the project.
- A project with more than one page also has `pages.json` and `pages/`. See [Pages of a project](#pages-of-a-project).

The published contract is `schema/document.schema.json`. The operation contract is `schema/operation.schema.json`.

Normal changes should go through an Assemblash interface. Then the engine validates each change and records it in history.

## Canvas

The canvas is the fixed-size surface under the layers.

| Field | Rule |
| --- | --- |
| `width` | Positive finite number, in pixels. |
| `height` | Positive finite number, in pixels. |
| `background` | A solid colour, a gradient, or `null` for transparency. |
| `backgroundImage` | An asset and a fit. The image is above the background colour and below every layer. |
| `bleed` | Optional. Print bleed: `top`, `right`, `bottom`, and `left`, in pixels. |
| `margins` | Optional. Print margins: `top`, `right`, `bottom`, and `left`, in pixels. |
| `guides` | Optional. A list of guide lines. See [Guides](#guides). |

A canvas change does not scale the layers. The layers keep their sizes. The `anchor` sets the point of the old canvas that stays fixed. The anchor changes only the positions of the layers.

The anchor values are `top-left`, `top`, `top-right`, `left`, `center`, `right`, `bottom-left`, `bottom`, and `bottom-right`.

In the reference editor, click **Canvas** to open the Properties panel. Set **Width**, **Height**, **Background**, and **Canvas anchor**. Select **Apply changes** to submit all canvas fields as one undoable change.

```sh
assemblash canvas set ./poster --width 1200 --height 900 --background "#102030" --anchor center
assemblash canvas set ./poster --no-background
assemblash undo ./poster
```

MCP has `update_canvas` with `width`, `height`, `background`, `anchor`, `bleed`, `margins`, `guides`, `expectedVersion`, and `dryRun`. HTTP takes the same fields in an `updateCanvas` operation. Omit `background`, `bleed`, `margins`, or `guides` to keep it. Send `null` to remove it.

The engine refuses a resize that moves locked, protected, or read-only content. Nothing changes.

### Print geometry

`bleed` and `margins` describe a document for print. The canvas is the trim box: the paper size after the cut.

- `bleed` goes outward from each canvas edge. Content in the bleed is cut off after printing.
- `margins` go inward from each canvas edge. The area inside the margins is the safe area.
- A side that you do not write is `0`. Each side must be a finite number of `0` or more.
- The two margins of one axis must be less than the canvas size on that axis.
- `updateCanvas` applies these two rules. Loading a document does not apply them. Thus a document always opens, whatever its `bleed` and `margins` hold.

```json
"canvas": {
  "width": 1080,
  "height": 1350,
  "bleed": { "top": 9, "right": 9, "bottom": 9, "left": 9 },
  "margins": { "top": 36, "right": 36, "bottom": 36, "left": 36 }
}
```

A PNG, SVG, JPEG, or WebP export never reads `bleed` or `margins`. A PDF without `print` does not read them either. The exported bytes are the same with and without them. The fields enable the print-proofing warnings. See [Export warnings](paint-and-rendering.md#export-warnings).

A print PDF reads `bleed`. It uses the bleed for its bleed box, its trim box, and its crop marks. The bleed area holds no rendered content in this release. A print PDF does not read `margins`. See [Print PDF](paint-and-rendering.md#print-pdf).

Set them with the `updateCanvas` operation, the MCP tool `update_canvas`, or `canvas set`. Omit a field to keep it. Send `null` to remove it. One undo reverts the change. The engine refuses these requests with `operationRefused`, and nothing changes:

- a `bleed` or `margins` with a negative side;
- a `margins`, `width`, or `height` that leaves the margins with no safe area.

A request that changes neither the insets nor the canvas size keeps the insets as they are, also when they do not fit. A release before 1.14.0 keeps `margins` as an unknown field and can resize the canvas below them. Such a document opens in 1.14.0. Its export gives one `marginsLeaveNoSafeArea` warning and no margin warning for each layer. Set smaller margins with `updateCanvas` to fix it.

```sh
assemblash canvas set ./poster --bleed 9 --margins 36
assemblash canvas set ./poster --margins 36,24,36,24
assemblash canvas set ./poster --no-bleed --no-margins
```

`--bleed` and `--margins` take one number for all sides, or four numbers in the order `top,right,bottom,left`.

Studio edits the two fields in the canvas properties and sends them in one `updateCanvas` operation. It draws the margins, the trim box, and the bleed as lines above the page. The lines are a part of the view. They are not in the document, in the history, or in an export.

### Guides

`guides` is a list of straight lines across the canvas. They help a person to position the layers. From 1.17.6, a layer that a person moves in Studio snaps to them. The `snapTo` operation does not have a guide as its target.

```json
"canvas": {
  "width": 1080,
  "height": 1350,
  "guides": [
    { "axis": "vertical", "position": 120 },
    { "axis": "horizontal", "position": 337.5 }
  ]
}
```

- `axis` is `vertical` or `horizontal`.
- `position` is a distance in canvas pixels. For a `vertical` guide, it is the distance from the left edge. For a `horizontal` guide, it is the distance from the top edge. A fraction is permitted.
- Each page has its own guides.

No export, preview, or thumbnail reads `guides`. The exported bytes are the same with and without them. A document without guides does not have the field.

Set the list with the `updateCanvas` operation, the MCP tool `update_canvas`, or `canvas set`. The list replaces all guides. Omit it to keep the guides. Send an empty list to remove them. One undo reverts the change.

If a different program can edit the project at the same time, send `expectedRevision` with the list (HTTP and MCP). The engine refuses the change when the document is not the one that you read. Without it, your list replaces the guides that the other program added. `expectedVersion` alone is not sufficient: after an undo and a new edit, the same version number has other content. See [One operation layer](automation.md#one-operation-layer). `canvas set` has no such check. It reads and changes the project in one step, and it replaces the full list.

Use a number that JavaScript can hold exactly for a value that your program adds to a guide. For a larger whole number, such as `9007199254740993`, use a text. Studio sends the full list, and it does not change the guides while such a number stays in the list. Studio 1.17.7 and earlier releases round the number.

The engine refuses these requests, and nothing changes:

- a new guide outside the canvas. A position on an edge is permitted;
- a new guide with the axis and the position of a different guide;
- a list that is longer than 200 guides and longer than the list before it.

These rules apply only to new guides in an `updateCanvas` operation. An entry that the canvas already has is always accepted. Loading a document does not apply the rules. Thus a document always opens, and a save keeps each entry that this release does not know. If `guides` is not a list, remove it with an empty list first.

A change of the canvas size does not move the guides, also when `anchor` moves the layers. A guide that is then outside the canvas stays in the document. Studio shows it in the list of guides.

```sh
assemblash canvas set ./poster --guides v:120,h:337.5
assemblash canvas set ./poster --no-guides
```

`v` is a vertical guide and `h` is a horizontal guide.

### Layout guides in Studio

**Layout guides…** in the **Guides** section puts the guides of a layout on the page. The command search has the same command.

1. Select a layout: **3 columns**, **12 columns**, or **3 × 3 grid**.
2. Select an area: **Page** or **Safe area**. The safe area needs margins that are applied.
3. Look at the preview. The dialog also says how many guides the layout replaces.
4. Select **Add guides** or **Replace guides**.

The layout replaces all guides of the page that Studio knows. An entry of a different program stays. The change is one `updateCanvas` operation, and one undo brings the old guides back. After it, the lines are usual guides: move, add, or remove each one. The document does not store the layout. If you change the page size, the guides stay in their position. Use the dialog again.

If the size, the margins, the guides, the bleed, or the background of the page change while the dialog is open, Studio shows the new page and asks you to check the preview. A change from one whole number above 9007199254740991, or below -9007199254740991, to another one can give no new message, because a browser can read both as the same number. Studio does not replace the guides in this case. A change of a layer while the dialog is open does not stop the layout. If a different client changes the page after you confirm and before the layout is saved, Studio does not replace the guides, also when only a layer changed. Studio gives the reason.

If an entry that stays in the list has a whole number above 9007199254740991 or below -9007199254740991, Studio does not change the guides, because a browser cannot keep each such number exactly. You can remove the guide that has the number, if no other entry in the list has such a number. **Layout guides** does nothing while any guide or entry of the page has such a number, also a guide that the layout replaces. Remove this guide first.

For each axis, Studio divides the area into equal cells:

```text
line k = start margin + k × (page size − start margin − end margin) ÷ number of cells
```

- For **Page**, the two margins are 0, and the page edges get no guide. A layer snaps to a page edge without a guide.
- For **Safe area**, there is also a guide on each margin line of the axis that has cells. A margin of 0 gets no guide.
- A line between two cells is rounded to 0.001 px. A margin line has its exact position, so a layer that snaps to it is not outside the safe area.
- A column layout has no horizontal guides.
- The cells have no space between them.

Example: 3 columns on a page with a width of 900 give guides at 300 and 600. With a left margin of 30 and a right margin of 90, the guides are at 30, 290, 550, and 810.

A program can send the same list with `updateCanvas`, `update_canvas`, or `canvas set`:

```sh
assemblash canvas set ./poster --guides v:300,v:600
```

When the rulers show, a drag that starts on a guide moves the guide, not the layer below it. To move only layers, turn off **Show rulers**. The guides stay visible, and layers still snap to them.

### Guides in copies and templates

**Duplicate**, **Copy project**, and **Use template** copy the guides, the margins, and the bleed of each page. **Duplicate page** copies them for one page. The copy has no link to its source: a change to the copy never changes the source.

A project is a template only when it has a slot. **Copy project** also copies a project that has only a layout. If Studio cannot confirm that an edit that waits before the copy was saved, it makes no copy and gives the reason.

## Pages of a project

From 1.17.1, one project can hold more than one page. Each page is a document with its own canvas, layers, and history. All pages use the same `assets/` folder.

A project with one page does not change. The first added page adds these files:

```text
my-project/
├── document.json          the root page
├── history/               the history of the root page
├── assets/                the assets of all pages
├── pages.json             the page index: the pages in order
└── pages/
    ├── journal.jsonl      the project journal: page changes and undo
    └── doc_<ULID>/
        ├── document.json  one added page
        └── history/       the history of this page
```

- The **root page** is the page in `document.json`. A build before 1.17.1 opens this page only.
- The **page ID** is the document `id` of the page, `doc_<ULID>`. A page ID does not change when the page moves.
- `pages.json` lists the page IDs in order. Its `pageIndexVersion` is `1`. This build refuses an index with a higher version.
- The root page holds the `pageIndex` key. This key lists the pages. A build before 1.17.1 keeps it as an unknown field.
- `pages/journal.jsonl` records each page change and each edit of a page. Undo and redo use this journal.

The schema version stays `1`. A page document is a normal document.

### Page changes

| Action | Result |
| --- | --- |
| `insert` | Adds a blank white page at `at`. Without `width` and `height`, the page has the size of the page before it. |
| `insertImages` | Adds one page for each image asset in `assets`, in that order. Each page has the pixel size of its image and holds one image layer that fills the page. One change adds 1 to 100 pages. |
| `duplicate` | Copies the page `pageId` directly after it. The copy gets new IDs. A change to the copy does not change the source. |
| `move` | Moves the page `pageId` to the position `to`. `to` counts the positions without the page. |
| `remove` | Removes the page `pageId` from the page list. Its files stay, and undo restores the page. |
| `removeUnchanged` | From 1.17.7. Removes the page `pageId` only while its `revision` is `expectedRevision`. If not, the engine refuses it with `versionConflict`. |

Position `0` is before the first page. Without `at`, the new pages go at the end. Each change is one undo step.

An asset for `insertImages` must be in the asset list of a page, for example after an upload. An SVG asset has no pixel size. It cannot become a page in this release.

Send `expectedPages` with a change. It is the list of page IDs, in the order that you read them. If the page list changed after you read it, the engine refuses the change with `pageListChanged`. Send `dryRun` to make all checks and change nothing.

`expectedPages` compares the IDs of the pages, not their content. Use `removeUnchanged` to keep a page that another client changed after you read it. A build before 1.17.7 refuses this action. From 1.17.7, the engine refuses `expectedRevision` beside another action. Earlier builds ignore it there.

The engine does not remove the last page. It also does not remove a page that holds a protected, locked or read-only layer, because it cannot delete that layer.

### The page of an operation

- Send `pageId` to change one page.
- Without `pageId`, an operation that names layers changes the page of these layers.
- Without `pageId`, an operation that names no layer changes the root page. An example is a new layer. If the root page is not in the page list, send `pageId`.
- `expectedVersion` is the version of the page that the operation changes.

A caller that sends no `pageId` gets the same results as from 1.17.0 for a project with one page.

### Undo and redo across pages

Undo and redo work on the full project. Undo reverses the newest step: a page change or an edit on one page. Undo and redo take no `pageId`. From 1.17.7, `expectedTransaction` names the step: see [Undo or redo one step](automation.md#undo-or-redo-one-step). A new change after an undo ends the steps that you can redo.

A build before 1.17.1 can change the root page. When you open the project again, the engine adds one such step to the project journal. Undo then reverses it as the newest step. After two or more such steps on a page, undo stops at that page with `pageHistoryChanged`. Undo also stops when it would remove a page that has steps outside the project journal.

### Interrupted writes

A page change writes the new page files first. Then it adds one line to the project journal. Then it writes `pages.json`. The journal line is the commit point.

- If a write stops before the journal line, the new page folder is not part of the project. The engine keeps the folder.
- If a write stops after the journal line, the next open writes `pages.json` again from the journal.
- One edit, undo or redo can be in the page history but not in the project journal. Then the next open adds it to the project journal.
- A read, a copy and an export use the project journal and the page history. They do not miss a page or an edit that `pages.json` or `document.json` does not have yet.
- A duplicate or an export during a change starts again. If the project changes during each of five attempts, the copy stops with an error.
- The engine builds a copy in the folder `.assemblash-copy` of the target. It moves the files into place when the copy is complete, `document.json` last. It holds the lock of the target until then, so no other program can write there. If a copy is interrupted, for example by a power cut, use another target folder. The source does not change.

No part of the engine deletes a page folder.

Do not open the folder of a page as a project. The engine refuses a change there with `pageFolder`. Open the project and give the page ID.

### Older builds and copies

- A build before 1.17.1 opens the root page only. It writes `document.json`, `history/`, and new asset files only. The other page files stay unchanged.
- A build before 1.17.1 copies or exports the root page only. Its **Duplicate** and its project export make a copy with one page. It does not show a warning.
- 1.17.1 finds the pages that such a copy does not have. `assemblash page list --json` and `GET /api/projects/{id}/pages` list them in `missing`.

### Page errors

| Code | Status | Cause |
| --- | --- | --- |
| `noSuchPage` | 404 | The page is not in the page list of the project. `details.pageId` names it. |
| `invalidPageId` | 400 | The ID cannot name a page. A page ID is `doc_` followed by letters and digits. |
| `duplicatePage` | 409 | The page is already in the project. |
| `pageFolder` | 422 | The path is the folder of a page. Open its project. |
| `lastPage` | 422 | The change would remove the last page. |
| `positionOutOfRange` | 422 | The position is after the end of the page list. `details` has `at` and `pageCount`. |
| `pageListChanged` | 409 | The page list is not `expectedPages`. `details` has `expected` and `actual`. |
| `pageDocumentMismatch` | 422 | The folder of the page holds the document of another page (1.17.2). `details` has `pageId` and `foundPageId`. The engine does not show, change, or export such a page. |
| `pageHasProtectedLayer` | 422 | The page holds a protected, locked or read-only layer. |
| `assetWithoutSize` | 422 | The asset has no pixel size, for example an SVG. |
| `noSuchAsset` | 404 | No page of the project lists the asset. |
| `layerOnOtherPage` | 422 | The operation names `pageId` and a layer on another page. |
| `layersOnSeveralPages` | 422 | The operation has no `pageId` and names layers on more than one page. |
| `pageIdRequired` | 422 | The operation names no layer, and the root page is not in the page list. |
| `pageHistoryChanged` | 409 | Another program changed the page after the step that undo or redo wants to reverse. |
| `pageNotSupported` | 422 | A chart, table, or QR code layer goes to a page that is not the root page, or the project removed its root page. |
| `invalidPageIndex` | 422 | `pages.json` or the project journal cannot be read, was written by a newer build, or names another root page. |

### Root page only in 1.17.1

These functions use the root page only:

- charts, tables, and QR codes (`pageNotSupported` for another page);
- templates and variants, and the lists of slots and presets;
- the project preview on **Home** (`thumbnail.png`);
- `history`, `GET /api/projects/{id}/history`, and the **History** panel;
- the **Activity** list. A change on another page sends a `workspace` event only. See [Live workspace events](live-events.md).

A page is different from a [page set](#page-sets). A page set is a list of separate projects. The pages of a project are in one project folder.

## Page sets

A page set is an ordered list of projects, for example the pages of a carousel or a deck. A page set is not a document field. Each set is one file in the workspace, beside `projects/`:

```text
workspace/
├── projects/
│   ├── cover/
│   ├── inside/
│   └── back/
└── page-sets/
    ├── deck.json
    └── middle.json
```

The name of the set is the file name without `.json`. Each entry names one project or one other set:

```json
{
  "pages": [
    { "project": "cover" },
    { "set": "middle" },
    { "project": "back" }
  ]
}
```

A nested set adds its pages in the place where you name it. Thus `deck` above has the page `cover`, then the pages of `middle`, then the page `back`. Unknown keys stay in the file.

The engine resolves a set to a flat, ordered page list. It never drops a page. It refuses these sets with a typed error:

| Code | Cause |
| --- | --- |
| `pageSetLoop` | A set contains itself, directly or through other sets. The error names the loop, for example `a -> b -> a`. |
| `pageSetMemberMissing` | An entry names a project or a set that does not exist. The error lists every missing member. |
| `pageSetDuplicatePage` | One project is two pages of the set. A project can be one page only. |
| `pageSetTooDeep` | Sets are nested more than 32 deep, the resolved set included. The error names the chain, for example `a -> b -> c`. |
| `pageSetMalformed` | The file is not valid JSON of this shape, or an entry names zero or two members. |
| `pageSetNotFound` | No set has this name. |
| `invalidPageSetName` | The name is not one path segment. |

A set with no pages is valid. It resolves to no pages.

A project gives one page to a set: the page that a PNG export of this project alone holds. This is the root page. If the root page is not in the page list of the project, it is the first page of the list (1.17.10).

Export the pages of a set with `pages`, for example `deck:1-3,5`. A PDF holds one page for each selected page. See [Page sets](paint-and-rendering.md#page-sets) in the export formats.

Read page sets with `assemblash page-set list` and `assemblash page-set show <name>`, with `GET /api/page-sets` and `GET /api/page-sets/{name}`, or with the MCP tools `list_page_sets` and `get_page_set`. No interface writes a page-set file. Write the file to make or change a set.

The CLI commands only read. A `--workspace` directory without a `projects` directory is refused, and the CLI creates nothing there. `export --pages` applies the same rule.

## Layer kinds

| Kind | It draws | Main payload |
| --- | --- | --- |
| `text` | One block of text. | `text`, `fontFamily`, `fontSize`, `runs`. |
| `image` | One raster asset in its layer box. | `asset`, `fit`, `crop`. |
| `svg` | One SVG asset in its layer box. | `asset`, `fit`. |
| `shape` | A rectangle, an ellipse, a line, or a path. | `shape`, `fill`, `stroke`. |
| `group` | Its child layers, transformed as a unit. | `children`. |

A layer box is the area that the `transform` field sets. The layer box of a shape is its geometry. A rectangle fills the layer box. An ellipse is inscribed in the layer box. A line runs from the left-middle to the right-middle of the layer box. A path is scaled to the layer box. A move, a resize, or a rotate operation applies to a shape as it applies to any other layer.

Every layer has these fields:

| Field | Meaning |
| --- | --- |
| `id` | Stable ID, `layer_<ULID>`. |
| `name` | Human-facing name. It is not an identifier. |
| `transform` | `x`, `y`, `width`, `height`, `rotation`, `flipHorizontal`, and `flipVertical`. |
| `opacity` | From `0` to `1`. |
| `visible` | Whether the layer renders. |
| `locked` | Whether editing operations refuse the layer by default. |
| `protected` | Whether every operation that changes the layer is refused, for every caller. |
| `readOnly` | Whether inspection is allowed but every change is refused. |
| `blendMode` | How the layer composites with the layers below it. |
| `effects` | The effect stack, applied in order. |
| `clip` | The clip that cuts the layer to a shape: a rectangle, an ellipse, or a path. |
| `constraints` | Reserved for layout constraints. Preserved verbatim and never interpreted. |

The **Shapes** row in the Add panel adds a rectangle, an ellipse, or a line. The inspector of a shape changes **Fill**, **Stroke**, **Stroke width**, and, for a rectangle, **Corner radius**. Each row is one change that you can undo. The **None** button next to a paint removes it.

## Order, groups, and metadata

The layer array is bottom first. Array order is z-order.

A group contains layers. A group can contain another group. The children of a group are bottom first and position relative to the group. A transform on a group applies to all its children.

The operation layer has these layer operations:

- `create`, `update`, `delete`, `duplicate`, `move`, `resize`, `rotate`, `reorder`, `group`, `ungroup`, `setVisible`, `setLocked`, `rename`, `align`, `centerOnCanvas`, `distribute`, and `snapTo`.

Selection is not document state. Each client keeps its own selection. Every operation that acts on layers takes explicit layer IDs.

Metadata and other unknown fields stay in the document. A later save writes them again.

## Locking and protection

The engine enforces each flag. The flags are not only interface controls.

| Flag | Effect | Override |
| --- | --- | --- |
| `locked` | The engine refuses an operation that changes the layer. | `allowLocked` in an operation, or `--allow-locked` on the CLI. |
| `protected` | The engine refuses every operation that changes the layer. | None. |
| `readOnly` | The engine refuses every operation that changes the layer, from every interface. | None. |

The child layers of a group get the same check when an operation deletes or changes the group.

A slot cannot point at a protected or read-only layer. The engine refuses the slot definition.

## Clipping, cropping, and flips

A layer can carry a clip. An image layer can show only part of its source file. Both are document values. They are journalled, undoable, and reversible.

- **Clip.** A layer clips to its own layer box. The clip is a rectangle or an ellipse. A corner radius makes a rounded rectangle. A radius larger than the layer box makes a stadium. A path can also be the clip.
- **Crop.** An image layer shows a rectangle of its source file, in source pixels. The crop composes with `fit`. `fill` stretches the rectangle to the layer box. `contain` and `cover` work from the shape of the rectangle. Values outside the source clamp to the source. A rectangle that misses the source is refused.
- **Flip.** A layer mirrors horizontally, vertically, or both, about the centre of its layer box. Mirroring text mirrors its glyphs.

The clip sits inside the effect stack. A shadow on the layer follows the clipped shape. A rotated clipped layer is cut to the layer box in its parent space. A document with no clip, no crop, and no flip renders as it did before 1.8.0.

An imported image records its pixel size. Thus the engine can place a crop. If this build cannot read the size of an asset, the import still succeeds. The engine refuses a crop of that asset by name.

Set these values on the CLI with `set --clip-rect`, `--clip-radius`, `--clip-ellipse`, `--no-clip`, `--crop X,Y,W,H`, `--no-crop`, `--flip-h`, and `--flip-v`. The reference editor has inspector rows. MCP has the `clip`, `crop`, `flipHorizontal`, and `flipVertical` arguments of `update_layer`.

## Paths, dashes, and markers

A path shape carries an SVG path string. A clip can also carry a path string.

The path grammar:

- The accepted commands are `M`, `L`, `H`, `V`, `C`, `S`, `A`, and `Z`. Upper case and lower case are both accepted.
- The path starts with one `M` and ends with `Z`.
- The path holds at most 30 commands and 2048 bytes.
- Every number must be finite.

The engine refuses a path that breaks a rule. The message names the command and its position.

A stroke has these fields:

| Field | Rule |
| --- | --- |
| `dashArray` | At most 8 entries. Each entry is greater than zero. |
| `lineCap` | `butt`, `round`, or `square`. |
| `lineJoin` | `miter`, `round`, or `bevel`. |

A line has `markerStart` and `markerEnd`. The value is `arrow`, `circle`, or `none`. The marker size follows the stroke width. The engine refuses a marker on a shape that is not a line.

Presets carry `dashArray`, `lineCap`, and `lineJoin`. Markers belong to the line, so presets do not carry them.

The CLI has `add-path` and `set --path --dash --cap --join --marker-start --marker-end`. The reference editor has shape rows in the properties panel. MCP has the `path` argument of `add_shape_layer` and the `shape`, `path`, and marker arguments of `update_layer`.

A path shape paints its fill and its stroke. The stroke of a path is centred on the path edge, so half of the stroke width is outside the path. A path does not get the inset that a rectangle or an ellipse gets. Before 1.14.0, a path did not paint its stroke.

## Layer resizing

- Drag a canvas resize handle to change the layer boxes of the selected layers.
- Hold Shift to keep the ratio. On an edge, Shift changes both dimensions.
- An image corner keeps the ratio by default. Hold Shift to resize an image corner freely.
- Hold Alt to keep the centre. Combine Alt with Shift when necessary.
- Press or release these keys during a drag to update the outline without pointer movement.
- Press Escape to cancel. A completed resize uses one undo transaction.
- Text keeps its font sizes and raw runs. A free horizontal text resize measures the required height.
- A ratio resize keeps the scaled layer box height. A stale height response cannot replace that height.
- A positive subpixel layer box keeps its dimensions when the pointer does not move.
- A text selection keeps the authoritative canvas image while the outline moves. Scaled previews, groups, clips, effects, and interleaved selections can use the same outline-only fallback.
- The engine renders the committed document after the drag ends.
- Canvas resize handles are not available for zero-size layer boxes or for a selection of a parent and its child.
- The children of a rotated or flipped group also do not get these handles.
- A mixed selection with an unsupported item gets no resize handles.
- Use the Position and size rows of the inspector for supported edits.

## Persistence and undo

Assemblash saves every change immediately. There is no Save button.

Every successful operation is one journal entry with its actor and transaction ID. A refused operation does not change the document. When the disk fails two times in sequence, the engine cannot know whether the entry stays. It then answers `saveUncertain`, and not a refusal. You can undo and redo an operation, also after a restart. Undo rebuilds the state by replaying the journal onto the nearest snapshot. From 1.17.5, each change of the guides also writes a snapshot. See [Compatibility](#compatibility).

In a project with more than one page, undo and redo work on the full project. See [Undo and redo across pages](#undo-and-redo-across-pages).

A document written by release 1.0 stays readable by every 1.x release. The schema version stays at `1`.

## Compatibility

- A shape layer needs 1.6.0 or newer. Releases 1.0 to 1.5 refuse the whole document and name `shape` as an unknown layer kind.
- Releases 1.6.0 to 1.9.x keep a path shape or a path clip as written. They refuse to draw it and refuse an update that touches it.
- Gradient paints need 1.11.0. See [Paint and rendering](paint-and-rendering.md).
- Canvas editing needs 1.4.0 or newer. When a project history contains `updateCanvas`, 1.3.1 refuses `show` and `history`, also after undo. Continue to use the newer executable.
- `canvas.bleed` and `canvas.margins` need 1.14.0 or newer. An older 1.x release keeps them as unknown canvas fields, and its exports are the same.
- `canvas.guides` needs 1.17.5 or newer. Release 1.17.4 and earlier 1.x releases keep the guides as an unknown canvas field, and their exports are the same. They do not show the guides and cannot change them.
- Releases 1.4.0 to 1.17.4 ignore `guides` when they rebuild a state from the journal. For this reason, 1.17.5 writes a snapshot after each change of the guides. Then an undo or a redo in these releases keeps the guides. There is one exception. If 1.17.5 stops between the journal entry and its snapshot, and an older release opens the project next, that older release loses this one change of the guides. The guides before it stay. If 1.17.5 opens the project first, it writes the missing snapshot.
- Page sets need 1.14.0 or newer. An older release does not read `page-sets/`. It opens each member project unchanged.
- The export of a page set, the PDF, JPEG, and WebP exports, and the print PDF need 1.14.0 or newer. They add no document field. Release 1.13.1 opens each exported project unchanged, but it cannot write these formats.
- The pages of a project need 1.17.1 or newer. An older build opens the root page only and keeps the other page files unchanged. See [Older builds and copies](#older-builds-and-copies).
- Unknown fields survive load and save at every level of the document. This includes the inside of `clip`, `crop`, `stroke`, `shape`, and the effect stack.
- The stroke of a shape is painted inside its layer box. Thus the layer box is the visible size. A stroke narrower than 1 is a hairline on the edge and can extend half a pixel outside the layer box.

## Related pages

- [Text and fonts](text-and-fonts.md)
- [Paint and rendering](paint-and-rendering.md)
- [Automation](automation.md)
- [README](../README.md)
- [PRD](../PRD.md)
