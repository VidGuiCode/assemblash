<p align="center">
  <img src="assets/assemblash-mark.svg" width="72" alt="">
</p>

<h1 align="center">Assemblash</h1>

<p align="center">
  Create layered graphics on your computer. Edit the same document with a script or an AI agent.
</p>

<p align="center">
  <a href="https://github.com/VidGuiCode/assemblash/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/VidGuiCode/assemblash"></a>
  <a href="https://github.com/VidGuiCode/assemblash/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/VidGuiCode/assemblash/actions/workflows/ci.yml/badge.svg"></a>
  <a href="LICENSE"><img alt="Apache-2.0 license" src="https://img.shields.io/github/license/VidGuiCode/assemblash"></a>
</p>

<p align="center">
  <a href="https://github.com/VidGuiCode/assemblash/releases/latest"><strong>Download Assemblash</strong></a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="#check-for-an-update">Updates</a> ·
  <a href="#try-the-poster-from-the-command-line">CLI example</a> ·
  <a href="#connect-an-ai-agent">Connect an agent</a> ·
  <a href="#guides">Guides</a>
</p>

<p align="center">
  <img src="assets/hero.png" width="1000" alt="A day at Little Bay. A sailboat passes a striped lighthouse. A blue selection box surrounds the orange sun.">
</p>

<p align="center">
  <em>A day at Little Bay</em> · <a href="examples/readme-hero">Explore the editable poster</a>
</p>

Move the sailboat. Change the title. Hide the blue box around the sun.
Each change leaves the rest of the poster intact.
All three illustrations on this page use only Assemblash text and shape layers.

Use the browser editor for a single poster, diagram or social image.
For a series, turn the parts that change into template slots.
A script can fill those slots and export each version.

**Assemblash runs locally on Windows, macOS and Linux.**
You can create, edit and export offline with local fonts and assets.
You do not need an account or an AI model.

## Quick start

This guide covers **1.17.11**. See the [changelog](CHANGELOG.md) for other versions.

### Start Studio on Windows

1. Open [GitHub Releases](https://github.com/VidGuiCode/assemblash/releases/latest).
2. Download `assemblash-v1.17.11-windows-x86_64-setup.exe` for Intel or AMD.
   For Windows on ARM64, use `assemblash-v1.17.11-windows-aarch64-setup.exe`.
3. Check the source, publisher information and release checksum before you open Setup.
4. Open Setup and check the installation folder.
5. Select the desktop shortcut if you want one.
6. Select **Install**. Setup installs Assemblash for your Windows account.
7. Select **Open Assemblash**. Studio uses your default browser.
8. Next time, open **Assemblash** from Start.

Studio needs no terminal or PATH change.
If you start Studio again with the same workspace, it opens the running editor.

<details>
<summary>Windows portable ZIP, CLI access, repair and removal</summary>

For a portable copy, download `assemblash-v1.17.11-windows-x86_64.zip` or `assemblash-v1.17.11-windows-aarch64.zip`.
Extract the complete ZIP into a writable folder.
Open `assemblash-studio.exe`. Keep `assemblash.exe` and the `.assemblash-portable` file beside it.
If you move this folder, copy your MCP configuration again.

Scripts and MCP clients use `assemblash.exe`. You can also download the CLI separately.
Setup can add the installation folder to your user PATH. Open a new terminal to use that change.

To repair the installation, stop Assemblash and run Setup again.
To remove it, use **Settings → Apps → Installed apps** in Windows.
Removal keeps your workspace, including projects, fonts, exports and settings.

</details>

### Start Studio on macOS or Linux

Find your file on the [release page](https://github.com/VidGuiCode/assemblash/releases/latest).

| System | Intel or AMD (x86_64) | ARM64 |
| --- | --- | --- |
| macOS | `macos-x86_64.tar.gz` | `macos-aarch64.tar.gz` (Apple silicon) |
| Debian or Ubuntu | `_amd64.deb` | `_arm64.deb` |
| Other Linux systems | `linux-x86_64.tar.gz` | `linux-aarch64.tar.gz` |

- **macOS or Linux archive** — Extract the `.tar.gz` file. Open `assemblash` in the extracted folder.
  Keep the terminal open while you work.
- **Debian or Ubuntu** — Open a terminal in the download folder.
  Run `sudo apt install ./assemblash_1.17.11-1_amd64.deb`. Use the `arm64` file on ARM64.
  Open Assemblash from the application menu.

Studio opens in your browser.

<details>
<summary>Check a download</summary>

Compare the SHA-256 digest of the downloaded file with the entry in `SHA256SUMS` on the same release page.
If the digests differ, do not open the file.
If the system blocks the program, check the source and follow your software installation policy.

</details>

### Make your first image

1. On **Home**, select a canvas size. Use **Custom** to enter dimensions in pixels.
2. Enter a project name.
3. Select **Create project**.
4. Open **Shapes** and add a shape.
5. Drag the shape on the canvas. Use the inspector to change its colour.
6. Select **Export**.
7. Choose **PNG** to save an image.

Studio saves each applied edit. Apply any local draft before you close its editor.
Use **Undo** and **Redo** in the top bar.

### Edit in Studio

- Press **Ctrl+K** or **Command+K** to find actions, layers, projects, templates, fonts and zoom levels.
- Press **?** outside an input field to see the shortcuts.
- Select a layer to show the selection tools. Click empty space on or around the canvas to clear the selection.
- Drag with the middle mouse button or hold **Space** and drag to pan. Your selection stays active.
- Drag a numeric property label to preview a change. Release the pointer to make one history entry.
- Select a swatch to use a document colour or a recent colour.
- In **Export**, select a quick preset. Check the format and size before you export.

The browser saves your panel layout when local storage is available.

<details>
<summary>Text, images and export formats</summary>

- Open **Fonts** to import local font files.
  You can also download the default pack with Noto Sans, Noto Serif and Noto Sans Mono.
- Use **Text** for a title, **Uploads** for an image and **Vector** for an SVG file.
- Choose PNG, SVG, PDF, JPEG or lossless WebP at export.
  JPEG accepts a quality value from 1 to 100.
  For PDF, **Add crop marks and bleed** adds a trim box, a bleed box and crop marks.
  For PDF, **PDF mode** selects **Raster** (the default) or **Vector**.
  A vector PDF has text that you can select and search, and vector paths.
  An effect that PDF cannot draw, such as a blur or a shadow, becomes an image for that layer only.
  Studio lists each such layer after the export.
  From 1.17.9, **Check for problems** lists the warnings of the export before you write the file.
  Select the button of an entry to go to its layer. Then open **Export** to return to the check.
  **Page size** selects **Canvas points**, **A4**, **A3** or **Letter**.
  Studio shows the size in millimeters and any white padding before you export.

</details>

<details>
<summary>Rulers, guides, margins and bleed</summary>

Select **View options** (the ruler icon) beside the zoom controls to show or hide these view aids:

- **Show rulers** shows one ruler above the canvas and one at its left. The zero of each ruler is at the edge of the page that you edit. You can also press **Shift+R**.
- **Show grid** shows lines at the numbers of the rulers.
- **Show margins** shows the safe area of the page.
- **Show trim and bleed** shows the page edge and the bleed edge.
- **Show guides** shows the guides of the page.
- **Snap to guides and layers** turns snapping on or off. See below.

The lines show on the page that you edit only.
The margin lines and the bleed lines show only when the page has these values.
A switch changes only your view. It does not change the project, the undo history or an export.
The browser saves the switches when local storage is available.

To set the values:

1. Select the canvas size beside the zoom controls. The canvas properties open.
2. Clear **Same on all sides** if you want a different value for each side.
   Then enter **Margins (px)** or **Bleed (px)**.
3. Select **Apply changes**. One undo reverts all the values that you applied.

Select **Clear margins** or **Clear bleed**, and then **Apply changes**, to remove the values.
Fill all four sides, or empty all four. Studio does not accept one empty side beside a filled one.
Studio does not accept margins that leave no room on the page. The message shows below the fields, and the project does not change.

Values that you did not apply stay with their page when you select a layer or go to a different page.
**Apply changes** changes only the fields that you edited. The other fields always show the saved values, also after a different client changed them.
If a different client changed a field that you edited, your text stays and Studio shows the new saved value.
Select **Reset** to show the saved values again.
See [Print geometry](docs/document-model.md#print-geometry).

A guide is a line across the page that helps you to position layers. The project keeps the guides. No export shows them.

1. Show the rulers. Drag from the top ruler for a horizontal guide, or from the left ruler for a vertical guide.
2. Drag a guide to move it. If a selected layer covers the page, drag the end of the guide beside the page. Drag a guide onto its ruler or off the page to remove it. Press **Escape** during the drag to change nothing.
3. To enter an exact position, select the canvas size beside the zoom controls. Then use **Guides** in the properties. **Remove all guides** is there too. Write the number as the rulers show it in your language.
4. To get columns or a grid, select **Layout guides…** in **Guides**. Select a layout and look at the preview. Then select **Add guides** or **Replace guides**.

Each change is one undo step. Hide the rulers to make sure that a drag does not move a guide.
See [Guides](docs/document-model.md#guides).

From 1.17.6, a layer snaps when you move it or change its size with the mouse:

- An edge or the centre of the layer stops at the nearest line that is not more than 6 screen pixels away.
  The lines are the guides, the margins, the edges and the centre of the page, and the edges and the centres of the other layers.
- Only layers that show in the window attract. Their edges attract edges, and their centres attract centres.
- A pink line shows where the layer snapped. On a dark page the line is yellow. The project saves exactly this position.
- Hidden guides, hidden margins and hidden layers do not attract.
- Hold **Ctrl** (**Command** on macOS) during the drag to turn snapping off for that moment.
  You can also zoom in, or use the arrow keys to move the layer by one pixel. The arrow keys do not snap.
- Press **Escape** during the drag to change nothing.
- Several selected layers and a group snap as one box. A rotated layer snaps when you move it, but not when you change its size.

</details>

<details>
<summary>Pages of a project</summary>

From 1.17.1, one project can hold more than one page.

- Select **Add page** beside the zoom controls, or **+ Add page** below the last page.
  The new page is blank and white. It has the size of the page before it.
- The pages are stacked vertically in one scroll. Click a page to edit it.
  The page number and the page count show beside the zoom, for example **2 / 3**.
- Use the arrows beside the page number to go to the previous page or the next page.
- Above each page at the right, select the copy icon to duplicate the page.
  Select the plus to add a page after it.
  Select the small plus between two pages to insert a page there.
- Open **More page options** beside **Add page** to duplicate, move or remove the page that you edit.
  **Add images as pages** adds one page for each image, in the order that you select.
- Edits, uploads and exports go to the page that you edit.
  **Export → PDF** starts with all pages of the project.
- From 1.17.3, select **Current page**, **Selected pages** or **All pages** in **Export**.
  Select the pages with the checkboxes, or type a range such as `1,3-5`.
  Selected pages go to one PDF, or to one numbered image for each page in a ZIP file.
- Undo reverses the newest step on any page and shows that page.
  Undo also restores a removed page.
- From 1.17.7, Studio asks before **Undo** or **Redo** takes a step that was not made in this window.
  The question shows the kind of change, the page and who made it. Nothing changes before you confirm.
  When only you change the project, there is no question.
- Studio remembers the page that you edit.
- Studio keeps images only for the pages in view and the next page on each side.
  It also keeps up to 64 MiB of encoded previews. During a fast scroll, a page that you did not see before can be blank for a short time.
  The smoothness of zoom, pan and scroll was measured in a headless browser without a graphics card, and not on a real screen.
- Charts, tables and QR codes go on the root page only.
  The root page is the first page of a project, unless you moved it.

A build before 1.17.1 opens the root page only. It keeps the other pages unchanged.
See [Pages of a project](docs/document-model.md#pages-of-a-project).

</details>

<details>
<summary>Projects, templates and page sets</summary>

Select **Home** to return to the gallery. Your tabs stay open.
Search by project name or ID. Sort by **Last edited** or **Name A–Z**.
Select **Show more** to see the next 200 projects.

- Select **Templates** to find projects with slots.
  Select **Use template** to open a copy with a new ID.
- Use the card menu to duplicate, rename, export or delete a project.
  Check the name and ID before you confirm deletion. You cannot undo a deletion.
- Each project tab can show a small preview. Drag a tab to change its position.
  You can also press Alt+Shift+Left Arrow or Alt+Shift+Right Arrow.
  Each tab keeps its selection, zoom, panels and undo history.
  Select **×** to close the tab and release its project lock.
- Open **+ → Page sets** to load an ordered list of projects into adjacent tabs.
  To export the set as one file, select **Export → PDF** on a page.
  Choose all pages in the set. See [Page sets](docs/document-model.md#page-sets).

The editor supports English, French and German.
In **Settings → Application**, select Light, Dark or System.
This setting changes only the editor appearance.

</details>

### Check for an update

**If you use 1.16.4 or earlier**, stop Assemblash before you install 1.17.11 from the [release page](https://github.com/VidGuiCode/assemblash/releases/latest).
Keep your existing workspace. For a managed installation, use the same package manager.

**From 1.16.5**, use the local editor for the next update.

1. Open **Settings → Updates**.
2. Select **Check now**. This keeps your scheduled check preference.
3. Check the installed version, available stable version and installation type.
4. If the update is available, select **Update and restart** once.
5. Keep the browser tab open.

Studio checks the download before it stops the local editor. It saves the view in this browser tab.
If the replacement fails to start, Studio tries the previous version once.
A package manager controls updates for its installations. Follow the instructions in **Updates**.
See [Updates and recovery](docs/automation.md#update-checking) for the CLI and server rules.

### Stop Assemblash

Open **Settings → Preferences and program**. Select **Stop Assemblash**.
Closing a browser tab can leave the local editor running.
If you started Assemblash from a terminal, you can also press **Ctrl+C** there.

## Try the poster from the command line

The blue box and pointer are shapes in the `Selection illustration` group.
Hide that group to get a clean poster.

Run these commands from the repository root with `assemblash` on your `PATH`.
Use a new folder for `./poster`. The copy keeps the original layer IDs.

```sh
assemblash project export ./examples/readme-hero --to ./poster
assemblash set ./poster --layer layer_01M9VWS52AVQTH1KF542R7RYSZ --visible false
assemblash export ./poster little-bay.png --scale 2 --font-dir ./examples/fonts
```

Open `little-bay.png`. The sun stays in place. The box and pointer disappear.
The [example fonts](examples/fonts) come with the repository.

To restore the group and export the original illustration, run these commands.

```sh
assemblash undo ./poster
assemblash export ./poster original.png --scale 2 --font-dir ./examples/fonts
```

Use `assemblash show ./poster` to find other layer IDs.
Use `assemblash history ./poster` to inspect the changes.

## What you can edit

<p align="center">
  <img src="assets/capabilities.png" width="1000" alt="Six editable examples show title text, sailboat paths, a sunset gradient, grouped flowers, a circular lighthouse clip and postcard shadows.">
</p>

<p align="center"><a href="examples/readme-capabilities">Explore the six examples in one document</a></p>

- **Text and layout** — Style a range of text, justify paragraphs and set line spacing.
- **Layers** — Combine text, images, SVG files and shapes. Move related layers together in nested groups.
- **Paint** — Use solid colours, linear or radial gradients, blend modes and effects.
- **Data** — Create [charts, tables and QR codes](docs/charts-tables-and-qr.md).
  Update the source values to generate a new version.
- **Templates** — Define slots, apply presets and [export variants](docs/paint-and-rendering.md#variants).
- **Pages** — Stack [more than one page](docs/document-model.md#pages-of-a-project) in one project. Export all pages as one PDF.

## Connect an AI agent

An agent can inspect and edit your open project through the Model Context Protocol (MCP).
Assemblash does not include an AI model. Your MCP client supplies the agent.

1. Open **Home** in Assemblash.
2. Select **Copy MCP config** for JSON.
   For Codex or a server URL, open **Connection instructions** and select **Copy** for your client.
3. Paste the configuration into your client's MCP settings.
   For Codex, use `~/.codex/config.toml` or **Settings → MCP servers → Add server → STDIO**.
4. Restart the client.
5. Ask the agent to inspect a project before it makes changes.

> List my Assemblash projects. Show me the layers in the most recent project.
> Leave the document unchanged.

Keep the full program and workspace paths in the copied configuration.
Keep the editor open to see changes. A dot on a hidden tab indicates a change.
Open the tab to review it. See the [MCP guide](docs/automation.md#mcp) for tool details.

### Review agent activity

The top bar shows connected agents and the active tool.
Select the agent indicator or **Activity** to see recent changes to the open project.
On **Home**, select **Activity** to see changes across the workspace.

- Select a layer in the list to focus it on the canvas.
- A brief outline identifies a layer that an agent creates or changes.
- Select **Undo agent step** to undo the newest agent edit.
  A later journal entry disables this control. Check **History** before you undo other changes.

Studio uses the [live event stream](docs/live-events.md).
If the stream fails three times, Studio shows **Polling** and checks for changes every 1.5 seconds.
Studio returns to live updates when the connection recovers.

## How edits work

<p align="center">
  <img src="assets/pipeline.png" width="1000" alt="The editor, CLI, HTTP API and MCP server use the same checks and document history. Export the document as SVG, PDF or PNG.">
</p>

<p align="center"><a href="examples/readme-pipeline">Explore the editable diagram</a></p>

| Interface | Use it to | Start with |
| --- | --- | --- |
| Browser editor | Arrange layers on the canvas | `assemblash` |
| [CLI](docs/automation.md#cli) | Automate a local task | `assemblash --help` |
| [HTTP API](docs/automation.md#http-api) | Connect an application | `assemblash serve` |
| [MCP server](docs/automation.md#mcp) | Give an agent access to the workspace | `assemblash mcp` |

All four interfaces use the same Rust [crates](crates/).
The engine checks each edit against layer restrictions and validates the result.
A refused edit leaves the document unchanged.

- A dry run checks a proposed change without saving it.
- An expected version prevents a client from overwriting a newer edit.
- The history records the actor and transaction ID. Undo and redo work after a restart.
- For identical PNGs, use the same document, assets, font files, render settings and renderer version.
  Each CLI export prints the file path and a `sha256:` digest.

## Find your workspace

Run `assemblash workspace` to see the active folder.
The workspace contains projects, fonts and settings.

| System | Default folder |
| --- | --- |
| Windows | `%APPDATA%\Assemblash` |
| macOS | `~/Library/Application Support/Assemblash` |
| Linux | `~/.local/share/assemblash` |

Each project has its own folder under `projects/`.
Copy the complete project folder for a backup. Keep a copy of the required font files too.

To restore a backup, stop Assemblash. Then put the complete project folder back.
Do not replace only `document.json`: the pages and the undo history are in other files.
To go to an earlier state, use **Undo**.

### Troubleshooting

| Problem | What to do |
| --- | --- |
| The browser does not open | On Windows, select **Open again** or **Copy local address**. For a terminal launch, use the address in the terminal. |
| An older editor opens | Stop the running editor. Check `assemblash --version`. On Windows, use `where.exe assemblash` to find other copies. |
| A font is missing | Import the required file in **Fonts**. For a CLI export, specify `--font-dir` or `--font-store`. |
| The AI client cannot start Assemblash | Copy the configuration again from **Home**. Check both full paths. |
| `projectLocked` | Connect to the running editor. Follow the [recovery guide](docs/automation.md#locks-and-recovery). Never delete `.assemblash-lock`. |
| `versionConflict` | Read the document again. Check the latest edits before you retry. |
| `historyStepChanged` | Another step is next. Read `undoStep` and `redoStep` again before you undo or redo. |

## Stability and limits

Assemblash 1.x reads documents from 1.0 and supports clients that use the 1.0 operation API.
A breaking change requires a major version and a documented migration.

- Assemblash uses only the fonts you supply. It does not substitute system fonts.
- The renderer supports fourteen blend modes. It rejects `color-dodge` and `color-burn` because their output varies across targets.
- Assemblash has no built-in AI image generator.
- The local server uses loopback by default. A non-loopback address requires an access token.
  See [Deployment](DEPLOYMENT.md) for TLS, user accounts and reverse proxies.

## Guides

| Guide | Topics |
| --- | --- |
| [Document model](docs/document-model.md) | Canvas, layers, paths, clipping and project files |
| [Text and fonts](docs/text-and-fonts.md) | Font files, text styles, alignment and warnings |
| [Paint and rendering](docs/paint-and-rendering.md) | Gradients, blend modes, effects and exports |
| [Automation](docs/automation.md) | CLI, HTTP, MCP, history and locks |
| [Live events](docs/live-events.md) | Agent activity, reconnection and undo checks |
| [Charts, tables and QR codes](docs/charts-tables-and-qr.md) | Input data and examples |
| [Product requirements](PRD.md) | Scope, requirements and design decisions |
| [Dependencies](DEPENDENCIES.md) | Packages and licences |

## Develop and contribute

To install the CLI from source, use [Rust 1.92 or newer](https://www.rust-lang.org/tools/install).
Run this command from the repository root.

```sh
cargo install --locked --path crates/assemblash-cli
```

Use the [Windows build guide](packaging/windows/README.md) to build the Studio launcher and Setup.

After publication, use the release tag to install the 1.17.11 CLI.

```sh
cargo install --git https://github.com/VidGuiCode/assemblash --tag v1.17.11 assemblash-cli
```

<details>
<summary>Run the development checks</summary>

Run the Rust checks from the repository root.

```sh
cargo fmt --all --check
cargo clippy --workspace --all-targets --all-features -- -D warnings
cargo test --workspace
```

Run the TypeScript checks in `ui/`.

```sh
cd ui
npm ci
npm run check
```

The Rust binary includes `ui/dist/`.
After an interface change, run `npm run build` in `ui/`.
Then run these commands from the repository root.

```sh
python scripts/ui_assets.py
python scripts/ui_notices.py
python scripts/ui_assets.py --check
python scripts/ui_notices.py --check
```

</details>

Read the [contribution guide](CONTRIBUTING.md) before you propose a change.
[Share your work](https://github.com/VidGuiCode/assemblash/discussions),
[report a bug](https://github.com/VidGuiCode/assemblash/issues/new?template=bug_report.yml)
or [request a feature](https://github.com/VidGuiCode/assemblash/issues/new?template=feature_request.yml).
Report security problems privately as described in [SECURITY.md](SECURITY.md).

Assemblash uses the [Apache License 2.0](LICENSE).
