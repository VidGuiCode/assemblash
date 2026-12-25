# Paint and rendering

This page describes colours, gradients, blend modes, the effect stack, the renderer, and export warnings.

## Solid colours

A colour position takes a solid sRGB colour or a gradient object. A solid colour is a string in the form `#rrggbb` or `#rrggbbaa`. The document stores the string as written.

Colour positions include the canvas background, the text fill, shape fills, strokes, and presets. Colour slot values stay solid colour strings.

The CLI accepts three forms for a colour argument: a hexadecimal colour, inline JSON, or `@file.json`.

```sh
assemblash canvas set ./poster --background @paint.json
assemblash set ./poster --layer <LAYER_ID> --color @paint.json
```

Two rules bound paints:

- The engine refuses a gradient shadow colour.
- The engine refuses an image shape fill. Use an image layer with a clip instead.

## Gradient paints

Use a gradient object for a canvas background, text, a shape fill, or a stroke. Presets accept the same paints.

A linear gradient has `kind`, `angle`, and `stops`. Angle `0` runs from left to right. Angle `90` runs from top to bottom. The angle turns clockwise as drawn.

A radial gradient has `kind`, `center`, `radius`, and `stops`. The centre and the radius are fractions of the painted layer box. The default centre is `{ "x": 0.5, "y": 0.5 }`. The default radius is `0.5`.

Each stop has `offset`, a solid `color`, and an optional `alpha`.

- `offset` values increase strictly within `0` to `1`.
- `alpha` defaults to `1`. It multiplies the colour alpha.
- A gradient has 1 to 16 stops.

The engine refuses an empty stop list, an invalid number, and an unsupported gradient kind.

```json
{
  "kind": "linear",
  "angle": 30,
  "stops": [
    { "offset": 0, "color": "#102030" },
    { "offset": 1, "color": "#ddeeff", "alpha": 0.7 }
  ]
}
```

A load keeps an unsupported gradient kind as written. An edit and a render refuse its use. The engine never guesses at a gradient kind.

In the reference editor, select **Gradient JSON** for a canvas paint. Enter the gradient object, then select **Use JSON paint**. Select **Apply changes** to submit the canvas draft.

## Canvas background image

Import an image asset before you use it as a canvas background. The canvas colour appears below the image. All layers appear above the image.

The fit is `fill`, `contain`, or `cover`. The default fit is `fill`.

```sh
assemblash canvas set ./poster --background-image <ASSET_ID> --background-image-fit cover
assemblash canvas set ./poster --clear-background-image
assemblash undo ./poster
```

HTTP `updateCanvas` and MCP `update_canvas` accept `backgroundImage: { "asset": "<ASSET_ID>", "fit": "cover" }`. Set `clearBackgroundImage: true` to remove the image. Omit both fields to keep it. The canvas image controls in the reference editor select or upload an image, set its fit, and remove it.

- The engine refuses a missing asset.
- The engine refuses a set and a clear in the same operation.
- Asset pruning keeps an asset that the canvas background uses.

## Blend modes

A layer has one of fourteen blend modes:

| Mode | Mode | Mode |
| --- | --- | --- |
| `normal` | `multiply` | `screen` |
| `overlay` | `darken` | `lighten` |
| `hard-light` | `soft-light` | `difference` |
| `exclusion` | `hue` | `saturation` |
| `color` | `luminosity` | |

The engine refuses `color-dodge` and `color-burn`. They are not bit-identical across every target. A mode that a newer build writes stays in the document. The renderer refuses it and never draws it as `normal`.

Set the mode with `set --blend` or `style --blend`. A preset can carry `blendMode`.

## Effect stack

An effect is a non-destructive adjustment. The document stores the effect stack as an array. The engine applies the effects in stored order. An effect never changes the stored pixels.

The engine supports eight effects:

| Type | Parameters | Neutral value |
| --- | --- | --- |
| `brightness` | `amount` | `1` |
| `contrast` | `amount` | `1` |
| `saturation` | `amount` | `1`, and `0` is greyscale |
| `blur` | `radius`, in document units | `0` |
| `grain` | `amount`, `seed`, `scale` | `0` amount |
| `dropShadow` | `dx`, `dy`, `blur`, `color` | No neutral value. `dx` and `dy` at `0` make a glow. |
| `hueRotate` | `degrees` | `0`, or any complete turn |
| `invert` | `amount` from `0` to `1` | `0` |

Details:

- `grain` is seeded. The same document grains the same way.
- A drop shadow colour with an `#rrggbbaa` alpha sets the flood opacity.
- `hueRotate` accepts any finite angle. Negative angles rotate in reverse. It uses the SVG hue matrix in sRGB.
- `invert` interpolates each RGB channel toward its inverse. An amount of `1` gives full inversion.
- `hueRotate` and `invert` preserve alpha and run in stored stack order.
- An unknown effect stays in the document. The renderer refuses it. It is never skipped or guessed at.

```json
[
  { "type": "hueRotate", "degrees": 90 },
  { "type": "invert", "amount": 0.75 }
]
```

Apply the array with one reversible operation:

```sh
assemblash set ./project --layer layer_id --effects-file effects.json
```

HTTP takes the same array in `operation.effects` on an `update` operation. MCP takes it in `update_layer.effects`. The reference editor provides every effect in its Effects control.

Use `assemblash styles --json`, `GET /api/capabilities`, or MCP `list_capabilities` to inspect the supported set. All three serve the same canonical listing.

## Renderer pipeline

1. A pure function converts the document to SVG.
2. `resvg` and `tiny-skia` convert the SVG to pixels.
3. PNG export writes those pixels. SVG export writes the intermediate SVG. The raster PDF, JPEG, and WebP exports start from the same pixels as the PNG export. `assemblash-export` encodes them. A vector PDF (`pdfMode: "vector"`) converts the parsed SVG tree to PDF drawing operators. It does not use the pixels. See [Vector PDF](#vector-pdf).

The output size is the canvas size multiplied by the export scale. The pipeline is pure Rust, including text shaping. It has no platform-specific code path.

The renderer loads fonts only from the font store or from the font files that you give it. It records a hash of each font file. Thus text and pixels are the same on all operating systems.

## Determinism

The same document, assets, and pinned font files give bit-identical PNGs on all six release targets.

- The renderer never reads a system font.
- The renderer never uses the network.
- Font files are hash-pinned. A changed font file changes the pixels and the recorded hash.
- The fourteen blend modes are the modes that pass the determinism check on every target.
- `export` writes no PNG timestamp by default. Two exports of the same document are byte-identical. Use `--timestamp` to record a time.
- The same promise applies to every export format: PNG, SVG, raster PDF, vector PDF, JPEG, and lossless WebP. Lossy WebP does not give the same bytes on all targets, so the engine refuses it.

## Export formats

An export writes one of five formats. PNG is the default.

| Format | Request value | File | Contents |
| --- | --- | --- | --- |
| PNG | `png` | `.png` | The pixels, with transparency. |
| SVG | `svg` | `.svg` | The intermediate SVG of the renderer. |
| PDF | `pdf` | `.pdf` | A raster PDF (one image for each page) or, with `pdfMode: "vector"`, a vector PDF. |
| JPEG | `jpeg` or `jpg` | `.jpg` | The pixels, flattened onto white. |
| WebP | `webp` | `.webp` | The pixels, lossless, with transparency. |

The request value is not case-sensitive. The engine never takes the format from the file extension. Any other value is refused with `exportFormatNotSupported`.

### Quality

- `quality` applies to JPEG only. The value is 1 to 100. The default is 90.
- A JPEG quality outside 1 to 100 is refused with `exportQualityOutOfRange`.
- WebP is lossless only. A `quality` with `webp` is a request for lossy WebP. The engine refuses it with `lossyWebpNotSupported`. For a lossy file, use `jpeg` with a quality.
- A `quality` with `png`, `svg`, or `pdf` is refused with `exportQualityNotApplicable`.

### JPEG

JPEG has no transparency. The engine flattens each pixel onto white before it encodes the file. A transparent area of the document is white in the JPEG. The flattening uses integer arithmetic only, so it gives the same bytes on all targets.

### Raster PDF

The PDF holds one image for each page. Each image is the PNG pixels of that page.

- One canvas pixel is one PDF point. A 1080 × 1350 canvas gives a page of 1080 × 1350 points.
- `scale` changes the resolution of the image. It does not change the page size.
- A page with transparent pixels keeps them in a soft mask. A page with only opaque pixels has no soft mask.
- The file has no creation date, no modification date, and no XMP metadata. Its `/ID` comes from the file content. Its producer is `Assemblash`.
- The text is part of the image. A PDF reader cannot select or search it.
- A PDF of the same pages is byte-identical on each export.

### Vector PDF

`pdfMode: "vector"` writes a PDF with searchable text and vector drawing. `pdfMode: "raster"` is the default. It gives the raster PDF above, byte for byte as 1.16.6 did.

- Plain text, text with styled runs, and justified text are real PDF glyphs. A PDF reader can select and search them. The PDF holds only the font subsets that the pages use, from the fonts that you loaded. The engine reads no other font.
- Paths, strokes, dashes, markers, gradients, clips, blend modes, charts, tables, and QR codes stay vector drawing. Photos stay images.
- A layer with an effect that PDF cannot draw is rasterized by itself. These effects are drop shadow, blur, grain, colour adjustment, and an SVG filter. The rest of the page stays vector. Text next to such a layer stays searchable. Text inside the layer is part of its image.
- The engine renders a rasterized layer at a fixed scale of 2 canvas pixels for each canvas unit. A side of the image is at most 5000 pixels. The result does not depend on `scale` or on the page size.
- Each rasterized layer gives one warning with the code `pdfVectorFallback`. The message is `page <N>, layer <id>: rasterized effect (<reason>)`. The reason is `drop shadow`, `blur`, `grain`, `color adjustment`, or `SVG filter`. A layer with more than one effect lists them. The warning has `layerId`, and `project` for a page set. The order is the page order, then the paint order. HTTP, MCP, the CLI, and Studio report the same warnings.
- `scale` does not change a vector PDF. `width` and `height` in the result are the canvas size in pixels, rounded. For a raster PDF they are the size of the first image, which includes `scale`.
- The file has no creation date, no modification date, and no XMP metadata. Its producer is `Assemblash`. A vector PDF of the same pages is byte-identical on each export and on all six release targets.
- `pdfMode` with a format other than `pdf` is refused with `pdfModeNeedsPdf`. A value other than `raster` or `vector` is refused with `pdfModeNotSupported`.

Known limits of the vector PDF in 1.17.0:

- PDFium and `pypdf` do not extract the contextual ligatures of JetBrains Mono (`calt`, for example `!=` and `->`) as the source characters. MuPDF extracts them correctly. Ordinary ligatures such as `fi` and `ffi` extract correctly in all three readers.
- The engine keeps the parsed page of every page of a set in memory until it writes the PDF. Memory use grows with the page count and with the size of the images. The raster PDF keeps only the compressed page. The engine has no memory limit for this in 1.17.0.
- The raster fallbacks of one PDF, all pages together, are limited. See [Page sets](#page-sets).

### PDF page size

`pageSize` sets the physical size of each PDF page. It applies to the raster PDF and to the vector PDF.

| Value | Page (portrait) |
| --- | --- |
| `canvas` | The default. One canvas pixel is one PDF point. |
| `a4` | 210 × 297 mm |
| `a3` | 297 × 420 mm |
| `letter` | 215.9 × 279.4 mm |

- A canvas that is wider than it is tall gives a landscape page. The engine swaps the two sides. A square canvas gives a portrait page.
- The engine never infers the paper size from the pixel size of the canvas.
- The artwork fits the page with one scale for both axes. The engine centers it. When the aspect ratio differs, the rest of the page is white. The engine never crops or stretches the artwork.
- The measured trim size is within 0.1 mm of the nominal size. `scale` does not change it.
- With `print`, the engine converts the bleed with the artwork scale. The mark zone stays 18 pt. The crop marks stay 0.25 pt lines.
- A `pageSize` with a format other than `pdf` is refused with `pageSizeNeedsPdf`. An unknown value is refused with `pageSizeNotSupported`.

### Print PDF

`print` adds print geometry to a PDF. It reads `canvas.bleed`. See [Print geometry](document-model.md#print-geometry).

- The page gets a `/TrimBox` and a `/BleedBox`. The trim box is the canvas.
- The page gets an 18 pt mark zone outside the bleed on each side, and crop marks in that zone. Each crop mark is a 0.25 pt line on a trim line.
- The artwork covers the trim box only. The bleed area holds no rendered content in this release. Content that crosses the trim edge is cut at the trim edge.
- A vector PDF has the same boxes. Its crop marks are vector lines.
- A document without `bleed`, or with a bleed of `0` on all sides, gives a plain page.
- `print` with a format other than `pdf` is refused with `printNeedsPdf`.

For a canvas of 1080 × 1350 with a bleed of 9, the page is 1134 × 1404 points. The bleed box is `18 18 1116 1386`. The trim box is `27 27 1107 1377`.

### Pages of a project

From 1.17.1, a project can hold more than one page. See [Pages of a project](document-model.md#pages-of-a-project).

- A `pdf` export without `pageId` holds all pages of the project, one PDF page for each page, in page order. This applies to the raster PDF and the vector PDF.
- A PNG, SVG, JPEG, or WebP export without `pageId` holds the root page, as in 1.17.0. If the root page is not in the page list, the export holds the first page.
- `pageId` selects one page, in every format. A `pdf` export with `pageId` holds that page only.
- `pageId` and `pages` together are refused. `pages` selects pages of a page set, not pages of a project.
- An export of a project with one page is the same as in 1.17.0.
- A PDF of a project has the same limits as a page-set PDF. See the limits in [Page sets](#page-sets).
- [Selected pages](#selected-pages) describes an export of some pages.
- In Studio, a PDF export starts with all pages. The other formats start with the page that Studio shows.

The CLI uses `--page`. HTTP and MCP use `pageId`.

### Selected pages

From 1.17.3, an export can hold some of the pages of a project.

| HTTP and MCP | CLI | Meaning |
| --- | --- | --- |
| `pageNumbers` | `--page-numbers` | Page numbers and ranges, for example `1,3-5`. The first page is `1`. |
| `pageIds` | `--page-ids` | Page IDs from the page list. |
| `expectedPages` | `--expect-pages` | All page IDs of the project, in order, as you read them. |
| `separateFiles` | `--separate-files` | Write one image file for each page. |

- Use only one of `pageId`, `pageNumbers`, and `pageIds`. Do not use the fields of this table with `pages`, which is for page sets. In HTTP, `expectedPages` with `pages` is permitted from 1.17.9. It has the projects of the set, see the [automation guide](automation.md#http-api).
- The output is in page order. A page that you name two times is exported one time.
- A page number is a position. It selects the page that has this position when the export starts. A page ID selects the same page after the order changes.
- Send `expectedPages` when a person or a program chose the pages from a list. If the list changed, the export is refused with `pageListChanged`. The engine checks the list again before it writes a file.
- A selection that is empty, that goes down, or that names a page that does not exist is refused. The refusal writes no file.
- A PDF holds all selected pages. An image format holds one page. More pages with an image format are refused with `pagesNeedPdf`, unless you send `separateFiles`.
- `separateFiles` adds the page number to the name: `poster-1.png`, `poster-3.png`. The number is the page number in the project. All numbers of one export have the same number of digits, for example `poster-02.png` and `poster-10.png`. The name with its number can have at most 60 characters in HTTP and MCP.
- `separateFiles` without selected pages writes all pages.
- One export with `separateFiles` writes at most 200 files. PNG, JPEG, and WebP files have at most 400 000 000 output pixels together.
- If one file of the export cannot be written, no file of the export changes.
- The export reads the project information and the selected pages only. A missing font or a missing image on another page does not stop it and gives no warning.
- The `document.json` of the project folder holds the project information. If it is damaged, no page can be exported.
- An export does not change the project.
- One selected page gives the same file as `pageId`. All selected pages give the same PDF as no selection.

A request without these fields gives the same files as in 1.17.1. The response has the same fields, and `hash`.

### Output files

These rules apply from 1.17.3.

- The engine follows the links in a path and then asks the file system what is there. The text of the path does not count.
- HTTP and MCP write to and read from the `exports/` directory of the project. Exports stay inside the project folder: a link that leads to another place is refused with `exportOutsideProject`.
- An export never replaces a file of a project. These are `document.json`, `pages.json`, the lock, and all files in `pages/`, `history/`, and `assets/`. If one of them is a link, the file behind the link is also a file of the project. The refusal is `exportOverProjectFile`. In the CLI, this rule also applies to `render`. The CLI can write to `exports/`.
- On Linux, `Assets/` and `assets/` are two different folders, so the CLI can write to `Assets/`. On a file system that ignores the case, they are one folder.
- On Linux and macOS, a hard link to a file of the project is also refused. On Windows, the engine does not find such a hard link. An export of selected pages then replaces only that name, and the file of the project does not change. An export without selected pages writes into the file.
- HTTP, MCP, and a CLI export of selected pages write a new file and then put it in the place of the old one. If this is not possible, the export gives an error and the old file does not change.
- MCP does not replace a file without `overwrite`. If two exports use the same free name at the same time, one gets the name and the other gets `exportExists`. This also applies when another program makes the file. `replaced` in the answer is correct for each export.
- Exports to the same directory put their files in place one after the other. Thus the files of two exports with separate files do not mix. The last complete export stays. A process that stops does not block a later export. Some network file systems have no lock for this, and a directory that you cannot read has none. There, the files of two such exports can mix, but each file is complete.
- An MCP cancel message stops an export that waits for another export. The export then changes no file. The message can come too late, for example when the first file is in place. Then the export is completed.
- If an export of separate files stops in the middle, the old files come back. If this is also not possible, the error is `exportIncomplete`. The message and `details.newFiles` give the files that are new.
- A new file that replaces an old one gets the permissions of the old file. Before that, only the owner can read it.
- If the output of a CLI export of selected pages is a link, the link stays and the file behind it is replaced. In a set of separate files, and in `exports/` over HTTP and MCP, the new file replaces the link.
- A CLI export without selected pages writes into the existing file, as in 1.17.1. Hard links to that file stay. If the write fails, the file can be incomplete.
- An output can be a pipe or a device, for example `/dev/stdout`, only when it is the one file of a CLI export. In all other cases, it is refused with `exportOverSpecialFile`. If `/dev/stdout` leads to a normal file, the rules for a normal file apply.
- `--output` must name a file. A path that ends with a separator is refused.
- `hash` in the response is the SHA-256 of the file. `GET .../exports/{file}` sends the hash of its bytes in the `x-assemblash-hash` header. If the two are different, another export replaced the file. Studio makes this check before it gives you a file.

### Page sets

`pages` exports the pages of a page set. See [Page sets](document-model.md#page-sets).

- `<set>` selects every page of the set, for example `deck`.
- `<set>:<selection>` selects some pages, for example `deck:1-3,5`. A selection is a comma-separated list of page numbers and ranges.
- Pages are numbered from 1, in manifest order. A nested set adds its pages in place.
- The export keeps manifest order. A page that you name two times is exported one time.
- A page number of `0`, a page above the page count, a range that goes down, or an empty selection is refused with `invalidPageSelection`.
- A `pdf` export holds every selected page. Any other format holds one image. More than one selected page with such a format is refused with `pagesNeedPdf`.
- Each page renders with the assets of its own project.

A page-set PDF, a variants PDF, and a PDF of the pages of a project have these limits. The engine checks them before it renders a page.

- One PDF holds at most 200 pages. More pages are refused with `pdfPageLimitExceeded`.
- A raster PDF renders at most 400 000 000 output pixels, all pages together. The pixels of a page are `round(width × scale) × round(height × scale)`. More pixels are refused with `pdfPixelLimitExceeded`. For example, 200 pages of 1414 × 1414 at scale 1 are in the limit.
- A vector PDF does not render a page at `scale`, so this check does not apply to it. The raster fallbacks of the whole PDF, all pages together, use at most 400 000 000 pixels. A request over this limit is refused with `pdfPixelLimitExceeded` before the engine writes a file. This also applies to a vector PDF of one page.
- At most 4 threads render PDF pages at one time in one process. Two exports at the same time share these threads. Each thread loads the fonts and assets of its page when it renders the page.

The CLI writes the file to the path that you give. HTTP and MCP write the file to the `exports/` directory of the project in the request. That project does not have to be a page of the set.

### Variants

A batch of variants takes `format` and `quality`, with the same rules.

- `png`, `svg`, `jpeg`, and `webp` write one file for each variant, `exports/<variant name>.<extension>`.
- `pdf` writes one PDF, `exports/<name>.pdf`, with one page for each variant in the order of the request. Without `name`, the file is `exports/variants.pdf`. Each variant in the result has its `page` number and the hash of the PDF.
- `name` applies to `pdf` only. `name` with another format is refused with `variantsNameNeedsPdf`.
- A variants PDF has no print geometry.
- A variants PDF takes `pdfMode` and `pageSize`. In vector mode, the response has `warnings` with one `pdfVectorFallback` warning for each rasterized layer. Page `n` is the variant at position `n`. The field is absent when no layer is rasterized and for every other batch. HTTP, MCP `render_variants`, and the CLI report it. The CLI prints the warnings on standard error, or as JSON with `--warnings-json`.
- A `pdf` batch with no variant is refused with `invalidPageSelection`, and no file is written.

From 1.16.0, a batch can come from CSV text instead of a list. Use `assemblash variants <PROJECT> --csv <FILE>`, or send `csv` instead of `variants` to `POST /api/projects/{id}/variants` or MCP `render_variants`. In the editor, open the template panel and click "Load JSON or CSV…", then select a `.csv` file.

From 1.16.0, `POST /api/projects/{id}/variants` also takes `preview`. This is the longest side, in pixels, of one small PNG of each variant. The value is 16 to 1024. The answer then has `previews`, with one `data:image/png;base64,` URL for each variant, in the order of `variants`. A preview is never larger than the file. The server does not write the previews to disk, so the files and their hashes are the same as without `preview`. A `pdf` batch with `preview` is refused with `invalidPreview`. The template panel asks for previews of 384 pixels and shows them in its gallery. "Download" fetches the full-size file.

- The first row holds the column names. Column `name` gives the file name of each variant. Each other column is the name of a slot.
- Each next row is one variant.
- An empty cell gives no value. The slot then keeps the content of the template, or a required slot is refused.
- A column that is not the name of a slot is refused with `templateRefused`. The message and `details.column` give the column. No file is written.
- A CSV with no `name` column, a column two times, or a row with a different number of fields is refused with `invalidCsv`.
- The reader is the same as for a chart or table CSV (RFC 4180, at most 1 MiB).
- The same values as CSV and as JSON give the same files.

```csv
name,headline,price
small,Small,£9
plain,Plain,
```

### Refusals

A refused export writes no file. The engine checks the format fields before it reads a project.

| Code | Cause |
| --- | --- |
| `exportFormatNotSupported` | The format is not one of the five formats. |
| `lossyWebpNotSupported` | A `quality` with `webp`. |
| `exportQualityOutOfRange` | A JPEG quality outside 1 to 100. |
| `exportQualityNotApplicable` | A `quality` with `png`, `svg`, or `pdf`. |
| `printNeedsPdf` | `print` with a format other than `pdf`. |
| `invalidPageSelection` | The page selection cannot be used. |
| `pagesNeedPdf` | More than one page with a format other than `pdf`. |
| `separateFilesNeedImage` | `separateFiles` with `pdf`. |
| `exportPageLimitExceeded` | `separateFiles` with more than 200 pages. |
| `exportPixelLimitExceeded` | `separateFiles` with more than 400 000 000 output pixels. |
| `pdfPageLimitExceeded` | A page-set or variants PDF with more than 200 pages. |
| `pdfPixelLimitExceeded` | A raster PDF with more than 400 000 000 output pixels, or a vector PDF whose raster fallbacks use more than 400 000 000 pixels. |
| `pdfModeNotSupported` | A `pdfMode` other than `raster` or `vector`. |
| `pdfModeNeedsPdf` | `pdfMode` with a format other than `pdf`. |
| `pageSizeNotSupported` | A `pageSize` other than `canvas`, `a4`, `a3`, or `letter`. |
| `pageSizeNeedsPdf` | `pageSize` with a format other than `pdf`. |
| `variantsNameNeedsPdf` | A variants `name` with a format other than `pdf`. |
| `timestampNeedsPng` | CLI only. `--timestamp` with a format other than `png`. |
| `exportEncodingFailed` | The encoder cannot write the image, for example because it is too large. |
| `colorSpaceNotSupported` | A colour space other than `srgb`. |
| `exportOutsideProject` | The `exports/` directory or the file leads out of the project folder. |
| `exportOverProjectFile` | The output is a file of a project, or a link to one. |
| `exportOverSpecialFile` | The output is a pipe, a device, or another special file. |
| `exportIncomplete` | An export of separate files stopped in the middle, and the old files could not all come back. `details.newFiles` has the new files. |

HTTP returns `exportOutsideProject`, `exportOverProjectFile`, and `exportOverSpecialFile` with status `409`, `exportIncomplete` with status `500`, and the other refusals with status `422`. A set that does not resolve gives a page-set code, for example `pageSetNotFound`. See [Page sets](document-model.md#page-sets).

## Export warnings

An export reports problems that did not stop it:

| Code | Meaning |
| --- | --- |
| `wordBrokenMidWord` | One word is too wide for its layer box, so the engine splits it. |
| `textOverflowsBox` | The text is taller than its layer box. |
| `textCoveredByLayer` | A later sibling layer covers the text. |
| `textMissingGlyph` | The font has no glyph for a character of the text. |
| `cannotMeasureText` | The engine cannot measure a text layer. |
| `lockReclaimed` | The server cleared a stale project lock before the export. HTTP and MCP only. |
| `contentOutsideMargins` | Print proofing. Text leaves the safe area, or other content crosses a margin line and stops before the trim edge. |
| `marginsLeaveNoSafeArea` | Print proofing. The margins of one axis add up to the canvas size or more. The export gives this warning one time and no `contentOutsideMargins` warning. |
| `contentInsideBleed` | Print proofing. Content touches or crosses a trim edge and stops before the bleed edge. |
| `assetBelowTargetResolution` | Print proofing. An image has fewer source pixels than the output pixels that it covers. |
| `pdfVectorFallback` | A vector PDF holds a layer as an image, because PDF cannot draw its effect. See [Vector PDF](#vector-pdf). |

Each warning has a `code`, a `message`, and a `layerId` when a layer applies. A warning changes no pixel and no exit status.

An export of more than one page reports the warnings of each page, in page order. These warnings have more fields:

- `project` is the project of the page. An export of a page set, an export of selected pages, and a PDF of a project with more than one page have it.
- `pageId` is the page. Only an export of selected pages has it.

For a page set, the CLI prints the project as a fourth column.

An SVG export and a vector PDF measure their warnings at scale 1. The other formats measure them at the export scale.

- The CLI prints one line for each warning on standard error.
- With `--warnings-json`, the CLI prints the array as JSON on standard output.
- The HTTP export response and the MCP `export_document` result contain a `warnings` array.

### Review an export before you write it

From 1.17.9, you can get the warnings and the refusals of an export without a file.

- In Studio, select **Check for problems** in the **Export** dialog. The list has one entry for each warning and each refusal, in the order of the pages. The button of an entry shows the layer, the page or the canvas settings. Open **Export** again to return to the check with the same choice.
- For a program, use [`POST /api/projects/{id}/export-review`](automation.md#review-an-export).

A review uses the same checks as the export of the same request. It writes no file, no history step and no event. It has these limits:

- It does not decode the data of an image. It does not find an image with a correct start and damaged data.
- It draws nothing. It does not find a computer without sufficient memory or disk space for the export.
- A page that the export refuses has the entry of its first refusal only. The other refusals come after you correct it. A page with a missing font also has no warnings before you correct it.
- An export can also refuse to write its file, for example because the target is a folder. A review does not check the target. In Studio, it also does not check the file name. The HTTP route checks a `name` that you send.
- A review does not lock the project. When another program holds the project, the export can be refused with `projectLocked` after a review without an entry.
- `lockReclaimed` is not in a review. It is a warning about the export itself.
- **No warnings** is not a proof that the print is correct. For example, print proofing does not check a layer in a rotated group.

### Print proofing

The four print-proofing warnings come only from a document that has `canvas.bleed` or `canvas.margins`. A document without these fields gets the same warnings as before 1.14.0. See [Print geometry](document-model.md#print-geometry).

- The engine checks each visible layer that is not a group. It uses the box of the layer on the canvas, with its rotation.
- A shape or an image that reaches the trim edge is art that runs to the edge. `contentOutsideMargins` does not report it on that side. `contentInsideBleed` checks it.
- Text does not run to the edge on purpose. Thus `contentOutsideMargins` reports text that is past the margin line, also when it is past the trim edge.
- A layer can be past a line by a very small distance, for example from the rounding of millimetres. From 0.00001 pixel there is always a warning. For a smaller distance there can be no warning, because rounding decides.
- `assetBelowTargetResolution` uses the crop and the fit of the image, and the export scale. The target is one source pixel for each output pixel. The engine does not check an asset with no recorded size.

### Colour space

Every export is sRGB. Professional print colour management, CMYK included, is out of scope. An export request can name its colour space: `--color-space` on the CLI `export`, and `colorSpace` on the HTTP export and on the MCP `export_document`. The only accepted value is `srgb`. Any other value, `cmyk` included, is refused with `colorSpaceNotSupported`, and no file is written. The engine never converts colours to another colour space.

## The SVG asset text rule

Text inside an imported SVG asset is different. It causes an error, not a warning.

The renderer refuses the render with a typed error that names the asset. The render continues only when each `<text>` in the asset names a font family that the render loaded.

- A generic family, such as `sans-serif`, is not sufficient.
- The font store never contains the fallback font of the renderer.
- Name a loaded family in the asset, or convert the text to outlines before you import the asset.

The 1.3.0 warning code `svgAssetTextWithoutFont` still exists. This case now gives the error instead.

## Compatibility

- Gradient paints need 1.11.0. Builds 1.0 to 1.10 refuse to open or export a document with gradient paints. They can also refuse a project whose journal holds gradient operations.
- Builds 1.0 to 1.15.0 do not show a project that they cannot read in their project lists. They do not say why. The project is not deleted. Open it with a newer build. From 1.15.1, each list writes one line on standard error for each project that it leaves out. From 1.16.0, the HTTP and MCP project lists also have an `unreadable` field, and the project picker shows each such project as a row that you cannot select.
- Release 1.10.0 keeps `backgroundImage` when it loads a document. Its renderer ignores the image. The canvas colour stays visible.
- Recovery with 1.10.0 can discard image metadata from a newer `updateCanvas` journal entry.
- Unknown fields survive inside `clip`, `crop`, `stroke`, `shape`, and the effect stack.
- Release 1.12.0 keeps `hueRotate` and `invert` as unknown effects and refuses to render them. HTTP returns `422 renderFailed`. Use 1.13.0 to render them.
- The PDF, JPEG, and WebP exports, `print`, and `pages` need 1.14.0. They add no document field. Release 1.13.1 opens every exported project unchanged.
- `pdfMode` and `pageSize` need 1.17.0 to write a vector PDF or a physical page size. They add no document field. An older release opens every project unchanged.
- Release 1.13.1 has no `--format`, `--quality`, `--pages`, or `--print` on `export`. Its HTTP export refuses the new body fields with `400 malformedRequest`. Its MCP `export_document` ignores the new arguments and writes a PNG.
- A PDF of all pages of a project needs 1.17.1. A build before 1.17.1 exports the root page only. See [Older builds and copies](document-model.md#older-builds-and-copies).
- The schema version stays at `1`.

## Related pages

- [Document model](document-model.md)
- [Text and fonts](text-and-fonts.md)
- [Automation](automation.md)
- [README](../README.md)
- [PRD](../PRD.md)
