# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

The document schema version is tracked separately from the release version; a
schema change is always noted explicitly.

## [1.17.13] — 2026-12-30

**Text drafts and queued Undo commands**

The document schema stays at version 1. The operation API does not change.

### Fixed

- Studio keeps separate drafts when two text edits on one layer fail.
  Press Escape to discard the current draft. Open the layer again to see the previous draft.
- Studio keeps unsaved text when you rename a project in Studio.
  If another client locks the layer or removes its page, copy the text from the message.
- Studio uses session storage to keep drafts when you reload the same browser tab.
  Open the text layer again. Press Ctrl+Enter to save the recovered draft.
  Click outside the editor to keep the draft for later.
  Closing the browser tab can discard drafts. Recovery requires available session storage.
- After an edit fails, queued Undo and Redo commands can only change edits that Studio saved after that failure.
  Wait for the queue to finish. Press Undo or Redo again to change older steps.
- When Undo or Redo loses keyboard focus because it becomes unavailable, Enter and Backspace no longer edit the selected text.
- The save indicator shows that an error needs attention when the queue finishes.

## [1.17.12] — 2026-12-27

**Typed text stays in its message**

`schemaVersion` stays 1. The document format, the operations, the export formats and the list of MCP tools do not change. After the update, start your agents again too: `assemblash mcp` keeps its version until then.

The checks ran in a headless browser, on Linux. They did not run on a real screen, on Windows or on macOS.

### Fixed

These faults were also in 1.17.11.

- Studio: when you type in a text layer and another client deletes this layer before Studio saves, a message shows your text. A later message does not remove it now. Your text stays on the first line until your next change or another action such as a click on another page. Later messages are on a second line below it. Before, for example, a copy of the project that waited replaced your text.
- Studio: in a window wider than 1500 px, a long message lay over the zoom controls and the canvas size. The message now has its own row above them, as in a narrower window.
- Studio: after a click on a message, **Delete** and Backspace do not remove the selected layer now, and Enter does not open its text. Before, a click on a message that lay over the page or over a button could cost you the layer. Click a layer, and the keys work again.

### Known limits

- Studio: in a window wider than 1500 px, the page at **Fit** is up to 28 px less high than in 1.17.11, because the message has its own row.
- Studio: at **Fit**, a long message covers a part of the round **+** between two pages, of **Add page** below the last page, and of the lower end of a vertical guide, as before in a window of 1500 px or less. A click on the covered part does nothing. Use the part that is free, or **Add page** in the zoom controls.
- Studio: when your browser has a minimum font size of 20 px or more, a message can cover a part of the bottom handle of a layer at **Fit**.
- Studio: in a window wider than 1500 px, at a zoom of 100 % or another zoom than **Fit**, a long message can cover a handle of the selected layer, as before, but at other places than in 1.17.11. Move the page until the handle is free.
- Studio: at a high zoom of the browser, the question about update checks can cover **Duplicate page** and the **+** for a new page, as before. Choose **Check for updates** or **Don't check**, or make the zoom of the browser smaller.
- Studio: after a click on a message, F2 and Ctrl+X still open or cut the selected layer, as before. Tab goes to the next control, as before, and then **Delete** and Backspace can remove the layer.
- Studio: after a click on a message, **Delete**, Backspace and Enter can stay without effect longer than necessary: after you choose something in the command search, after Ctrl+Z, or when Studio opens a refused text again. Click the layer, and the keys work again.
- Studio: after a click on a message, **Delete**, Backspace and Enter do nothing, so there is no deletion and no open text for a Ctrl+Z after them. Ctrl+Z then takes back your last saved change, for example a new layer, as it does without **Delete**. One **Redo** brings it back, if you make no other change first. In 1.17.11, Ctrl+Z after **Delete** brought the deleted layer back.
- Studio: after a swipe on a message with a finger, the button that you used last can keep the keyboard. Space then presses it again, for example **Undo** or **Delete**, as before. In 1.17.11, Enter before Space opened the text, and now it does not.
- Studio: text that you typed and that was not saved can still get lost, as before: when another client removes the page or locks the layer, when you type a second text for the same layer at once, when you rename the project, when Studio reloads, or when you go to another page. Then you must type the text again.
- Studio: when the server refuses an edit and another action waits behind it, a quick Undo can take back an older change, as before. **Redo** brings it back, if you make no other change first.
- Studio: the first edit of a project cannot be undone while Studio saves it, as before. Press **Undo** when the edit is saved.
- Studio: when an Undo or a Redo needs a question and you copy the project at once, the copy can be made without this step, as before. No message says so. Answer the question first, and then copy the project.
- Studio: when you press **Redo** with Tab and Enter and it switches off, a second Enter opens the text of the selected layer, as before. Backspace then deletes this text. One **Undo** brings it back.
- Studio: "Saving…" can stay in the top bar when nothing is left to save, as before: after a copy of a project with 64 tabs open, or when you paste and there is nothing to paste while an Undo looks for its step. The next edit clears it.
- Studio: the second line of a message keeps its language when you change the language, as the first line does.
- The other known limits of 1.17.11 stay.

## [1.17.11] — 2026-12-26

**Safer agent messages and keyboard after buttons**

`schemaVersion` stays 1. The document format, the operations, the export formats and the list of MCP tools do not change. After the update, start your agents again too: `assemblash mcp` keeps its version until then.

The checks ran in a headless browser, on Linux. They did not run on a real screen, on Windows or on macOS.

### Fixed

Each of these faults was also in 1.17.10.

- MCP: `delete_project` with `dryRun` two times in one message, first `true` and then `false`, deleted the project. So did `dryRun` beside `arguments`. Now a call with two equal names in one object is refused, and a guard in a place where no tool reads it is refused too. The guards are `dryRun`, `expectedVersion`, `expectedRevision`, `expectedTransaction` and `expectedPages`, with the exceptions in the [automation guide](docs/automation.md). This applies to `assemblash mcp`, to `assemblash mcp --project` and to `/mcp`.
- MCP: with `project`, `pageId`, `layerId` or another target beside `arguments`, a call could work on another project or page. Now it is refused, also for the tools that only read. The same value as in `arguments` is permitted.
- MCP: an agent that sends no `initialize` (protocol 2026-07-28) works through a running editor. Before, each call failed when the editor started after the agent. An agent that did nothing kept its projects locked for the editor.
- MCP: when the answer to a change does not arrive, `assemblash mcp` says that it is not known if the change was made. Before, it said to send the request again, and the change could be made two times. A request that the agent cancelled gets no such message.
- MCP: when an editor started while the agent did not read its answers, one request could get an error and then a success. Now it gets one answer.
- Studio: after a button of the Properties panel, the page bar, the project tabs or the activity list, also the list on Home, and after you open a project in the project menu, Backspace and Delete remove no layer. Before, the button lost the keyboard when the panel was drawn again, and the key deleted the selected layer. Select the layer again, or press on the page, to delete it.
- Studio: **Rename in Layers**, in the menu of a layer and in the command search, opens the name field in the Layers panel. Before, no field showed, and the keys that you pressed were for Studio: Backspace deleted the layer.
- Studio: after **Edit text** in the command search, the next key is for the text. Before, Backspace could delete the layer when Studio was slow to open the text.
- Studio: **Edit text** is not available, in the menu of a layer and in the command search, for a text in a rotated group. Studio cannot open such a text on the page. Before, the command did nothing, and the next Backspace deleted the layer. To edit the text, set the rotation of the group to 0. When **Edit text** or **Rename in Layers** opens no field, because another client changed the layer, Backspace and Delete remove no layer until you press on the page or on a layer.
- Studio: a name field in the Layers panel does not open again when its layer goes away and comes back, for example after an undo of another client. Before, the name that you typed could go to the wrong layer.
- Studio: Enter presses the button that you reached with Tab. Before, it opened the text of the selected layer. After a press with the mouse, Enter opens the text as before.
- Studio: a held Enter presses a button one time. Before, it made many undo steps, or it changed the text of a layer into empty lines.
- Studio: Enter on **Cancel** cancels in the form of a slot and in the dialog for a name. Before, it saved.

### Changed

- MCP: a tool that writes refuses each guard that it does not check, with the exceptions in the guide. For example, `export_document` refuses `expectedVersion`, and `move_layer` refuses `expectedRevision`. `open_project` refuses `dryRun` and `expectedVersion`. Before, these calls ignored the guard.

### Known limits

- MCP: a guard is not found in a list, in a text with JSON or in an object of an object that the tool does not know, or in the objects that have your data, such as `values` and `properties`. It has no effect there.
- MCP: an `assemblash mcp` of an earlier version in front of the new editor sends only the last one of two equal names. Start the agent again.
- MCP: a cancellation that arrives before its request has no effect. An answer can still arrive after a cancellation.
- MCP: when an agent sends a request with the id of a request that still waits, only one of the two gets an answer. MCP does not permit such an id.
- MCP: when an agent does not read its answers, `assemblash mcp` keeps the project locked until the agent reads them or stops.
- MCP: through a running editor, `import_asset` cannot import a file of 3 MiB or more, as before. The agent gets an error with `413`, or for a larger file the message that the editor did not answer and that it is not known if the change was made. Nothing was imported. With `assemblash mcp` and no editor, a file of 12 MiB or more gets no answer. The [automation guide](docs/automation.md) has the limits.
- Studio: after a button of the toolbar, zoom or undo, Backspace deletes the selected layer, as before. So does Backspace after a double click on a project in the project menu.
- Studio: after a button of a panel, Backspace can do nothing until you press on the page or select a layer. An arrow key after a project tab, zoom or undo in the command search, and an assistive tool that only moves the keyboard to a layer do not change this.
- Studio: when another client locks or removes a layer while the command search is open, **Rename in Layers** and **Edit text** can still open their field. Studio then refuses to save, and nothing changes in the project.
- Studio: **Edit text on canvas** in the Properties panel does nothing for a text in a rotated group, as before. Backspace deletes no layer after it.
- Studio: when you press a button with Tab and Enter, a second Enter can open the text of the selected layer. Use Space. Enter can also open the text when Studio saves a change of the panel after you pressed Tab.
- The other known limits of 1.17.10 stay, except those that are corrected here.

## [1.17.10] — 2026-12-25

**Workflow checks and defect sweep**

`schemaVersion` stays 1. The document format, the operations and the list of MCP tools do not change. The exported files do not change, with one exception: a page set with a removed first page. See **Fixed**.

The checks ran in a headless browser, on Linux. They did not run on a real screen, on Windows or on macOS.

### Fixed

Each of these faults was also in 1.17.9.

- MCP: `fill_template` fills all slots or none. Before, a call with `expectedVersion` stopped after the first slot, and one undo took back only the last slot. Now a fill is one step: the version increases by one, and one undo takes back all slots.
- MCP: `fill_template` and `set_layer_box` change only the page that they read. If another folder has the place of the project, the call is refused with `projectReplaced`. If the first page was removed, `fill_template` needs a `pageId`. Before, these tools could change another project, or a layer with the same id on another page. `set_layer_box` could also give a wrong position when another client moved the layer in the same moment.
- An export or a review of a page set takes the same page as an export of that project alone. When the first page of a project was removed, this is now the first page of its page list. Before, the page set exported the removed page. If Assemblash cannot read the page list or this page, it refuses the page set. This applies to HTTP, MCP and the command line.
- When the folder of the workspace is renamed or replaced while the editor runs, Studio and agents no longer get an answer from the other folder. This includes the list of projects, and the pictures of the projects and pages with their images. Before, some requests answered with empty lists and made a new workspace at the old path. Then you could not put the folder back. Now these requests are refused with `folderReplaced`, and nothing is made.
- A new project is refused in a folder that still has the page list of another project, also when Assemblash cannot read this list. Before, the project was made, and its pages could not be opened.
- In a copy of a project with a new name, each page with the name of the original gets the new name. Before, only the first page got it.
- A layer exactly on the margin line, on the trim edge or on the bleed edge gives no false warning. Before, some usual margins in millimetres gave one. A layer that is 0.00001 pixel or more past a line always gives the warning. For a smaller distance there can be no warning, because rounding decides.
- While **Settings** is open, no key acts on the page behind it. **Enter** presses the button that has the keyboard. **Escape** closes **Settings** and keeps the selection. A key that you still hold when **Settings** closes does nothing on the page until you release it, also when you go to another window and come back.
- Styled text: your own edits no longer make the open editor old. Before, **Apply** was refused after you moved a layer, and only **Discard** helped. A change of another client is still refused, and your text stays.
- Styled text: from the press on **Apply** or on **Discard draft and load current runs**, the button keeps the keyboard until you do something else. This includes the wait, a refusal and a lost answer. For **Apply**, it includes also a text layer that another client locks during the wait. Before, the next **Backspace** could delete the text layer.
- Styled text: a quick second press on **Apply** sends nothing. When the page has another state than the open editor, Studio says it, also when the version number is the same.
- A number field that is empty or not complete keeps its value when you leave it. Before, Studio saved 0. An empty margin in the canvas settings still means "no margin".
- Layers panel: a second quick drag puts the layer where you drop it. Before, it could go to a wrong place. A drop at the same place makes no step and keeps the redo steps. If the layer of the drop place is not there anymore, or went into the group that you move, Studio says that the change was not saved.
- MCP: `assemblash mcp --project` makes no default workspace when an agent reads the list of fonts. If a file has the place of this workspace, if its folder cannot be read, or if the text of its `config.toml` is not valid, the agent gets an error without the path.
- Home: the button that clears a search no longer goes away for a moment while Studio reads the list again.

### Changed

- An AI tool that uses version 1.17.10 while an earlier editor is open: a fill of two or more slots and an export of a page set are refused, and nothing is changed. The message says which version is necessary. Install the update in the editor, or stop the editor and start it again with the new version. A fill of one slot still works.
- [How to restore a backup](README.md#find-your-workspace) says to stop Assemblash and to put back the complete project folder.
- The [automation guide](docs/automation.md) says that HTTP ignores a field that it does not know in a change of pages.

### Known limits

These limits are also in 1.17.9.

- After a click on a button, layer keys still act on the selected layer. This also occurs after **Move page down**, after the undo of an agent step, and while the dialog of a QR code waits. Use **Undo**.
- After a refused edit, an undo that waits can take back an older step. Use **Redo**, and wait for **All changes saved** before you undo.
- In number fields, use the decimal mark of your browser. In a dash pattern, a comma always separates numbers: write `8.5, 4`.
- Studio can drop a typed value without a message when another client deletes the layer.
- Apply the JSON of a gradient before you select another layer. Studio does not keep it.
- Styled text: in two cases, **Backspace** can delete the text layer. The first is after **Apply** succeeds and another client changes the page. The second is after **Discard draft and load current runs**, when another client locks the text layer during the wait. Use **Undo**.
- When the folder of the workspace is replaced and put back during one request, the answer can still have data of the other folder.
- Drop one file at a time on the canvas. Studio adds only the first one.
- After you rename a project, Studio still shows the name in the document in some places.
- If page folders are missing, Studio shows only the first page. Put the folders back. Do this also before you copy the project.
- An export knows a project by its name. When another program gives this name to a different project while the **Export** dialog is open, the export can take that project.
- When you open **Export** again after the button of an entry, **All pages** and a page set have the pages of that time.
- **No warnings** is not a proof for a rotated or clipped group. A hidden text can give a warning.
- A second large export can wait for the first one. A cancelled export can still write its file.
- A dry run can repair the page list of a project after an interrupted save. It changes no content.
- When an earlier editor is still open, an AI tool gets the behaviour of that editor for the other tools, for example a new project, a copy, a fill of one slot and `set_layer_box`. Restart the editor after an update.
- Assemblash ignores a wrong argument name of an MCP tool, except the dry run and the guards that are in the [automation guide](docs/automation.md#mcp). Read the answer. A `dryRun` beside `arguments` is ignored. When a message has the same name two times, the last one counts.
- Files of a refused `page add-images` command can stay in `assets`.
- Do not edit a layer in Studio if another program stores whole numbers above 2^53 in it. Studio rounds them.
- When you rename a project folder by hand while the project is open, Studio asks if it may take the lock. Answer yes.
- **Layout guides** dialog: a press on **Cancel** during a change of another client can do nothing. Press again, or use **Escape**.

## [1.17.9] — 2026-12-25

**Print review before export**

`schemaVersion` stays 1. The document format, the operations and the exported files do not change.

The checks ran in a headless browser, on Linux. They did not run on a real screen, on Windows or on macOS.

### Added

- Studio: **Check for problems** in the **Export** dialog. It lists what the export would report or refuse, for all pages of your choice, and it writes no file. The list follows the choice and the changes of other clients until you close the dialog.
- The button of an entry shows its layer, its page or the canvas settings. Then open **Export** to return to the check with the same choice. This works one time.
- HTTP: `POST /api/projects/{id}/export-review` answers the same list for a program. See the [automation guide](docs/automation.md#review-an-export).
- HTTP: `expectedPages` also works for the export of a page set. It has the projects of the set, in order. If the set changed, the export is refused with `pageListChanged`. Studio sends it.
- After an export, Studio gives the number of the warnings that it did not show before, for example about margins, bleed or text. Before, Studio showed only the effects that a vector PDF holds as images.

### Fixed

Each of these faults was also in earlier releases.

- An AI agent that asked for a dry run of a delete, a rename, an export, a new project or template variants got the real action. For example, `delete_project` with `dryRun` deleted the project, and there is no undo for this. Now these tools refuse the call and change nothing. The same is true for `dryRun` in the `change` of `change_pages`, for another spelling such as `dry_run`, `dry-run` or `expected_version`, and for `expectedVersion` on a delete or a rename. The refusal says how to go on. This applies to MCP. See the [automation guide](docs/automation.md#mcp).
- After an export, **Backspace**, **Delete** and other keys no longer change the layer behind the **Export** dialog. The same is true for **Settings** and for the project picker after a click on its empty border.
- The **Export** dialog closes when another project comes on the screen. Before, it could stay open and export the project before.
- The open **Export** dialog shows a new page size of another client. When another client adds, moves or removes a page, the dialog says so. You then select **Show the new pages**.
- **Escape** in a number or text field of the panel that saves its value by itself takes back what you typed. Before, the value was saved when you left the field. A form with a button, for example the page size, keeps your text as before.
- When you open the name of a layer and leave it without an input, the name stays. Before, Studio could write an older name again, or the kind of the layer as its name.
- When another client removes a page of your choice, Studio no longer chooses another page for the export. You choose it. This is also true when one page is left, when Studio could not read the pages the first time, or when the page on the screen was removed just before you opened the dialog.
- An SVG export of a project with one page takes only the page that the dialog showed. Before, when another client put another page in its place, Studio could download the new page with the size of the old one. Now Studio refuses the export, and you choose the page.
- When another client adds a page during an export of all pages, or changes the projects of a page set, Studio asks you before it exports the new pages.
- A value that you put back in a field while Studio saves your edit before it is saved too. Before, Studio could lose it without a message, for example when you pasted the old number. This applies to the numbers, texts and colours of the panel, the size and the margins of the page, the name of a layer, and the text on the canvas.

### Known limits

- The review does not decode the data of an image, so it does not find an image with a correct start and damaged data. It does not check the target of the file, and it does not find that another program holds the project. In Studio, it does not check the file name. The HTTP route checks a name that a program sends.
- After **Escape**, a field can show an old value until you leave it. This occurs when Studio could not save an edit of this field, or when another client changed the value while you typed. This value is not saved.
- A page that the export refuses shows only its first refusal. The other refusals come after you correct it. A page with a missing font also shows no warnings before you correct it.
- **No warnings** is not a proof that the print is correct. For example, print proofing does not check a layer in a rotated group.
- An entry of another project in a page set has no button. Open that project to correct it.
- An export of a page set takes the root page of each project, also when this page was removed from the project. Earlier releases do the same.
- An export knows a project by its name. When another program gives this name to a different project while the **Export** dialog is open, the export can take that project. Earlier releases do the same.
- When you open **Export** again after the button of an entry, **All pages** and a page set have the pages of that time.
- A change of another project in a page set gives a new check only when Studio gets the message about it. The list shows the time of its check.
- An MCP tool still ignores other arguments that it does not know. For example, `export_document` ignores `expectedVersion`, and `update_layer` ignores `expectedRevision`.
- MCP: a dry run counts only as one `dryRun` in `arguments`. A `dryRun` beside `arguments` is ignored. When a message has the same name two times, the last one counts.
- The other cases of 1.17.8 in which a key can change the page when you do not expect it are still there.

## [1.17.8] — 2026-12-25

**Layout guides and template reuse**

`schemaVersion` stays 1. The document format, the operations and the exports do not change. A layout is stored as ordinary guides, so earlier 1.17 releases open and edit a project of 1.17.8.

The checks ran in a headless browser, on Linux. They did not run on a real screen, on Windows or on macOS.

### Added

- Studio: **Layout guides** in the **Guides** section of the page settings and in the command search. It adds the guides of 3 columns, 12 columns or a 3 × 3 grid to the page or to the safe area. The dialog shows the lines, the size of a cell and how many guides it replaces, before it changes the page. One **Undo** brings the old guides back.
- When the size, the margins, the guides, the bleed or the background of the page change while the dialog is open, the dialog says so and shows the new preview. Studio does not replace guides that you did not see. A change from one whole number above 9007199254740991, or below -9007199254740991, to another one can give no new message, because a browser can read both as the same number. In this case, Studio does not replace the guides.

### Fixed

Each of these faults was also in earlier releases.

- Studio can edit the guides of a page that has an entry of another program with a number such as `45.0`. Before, each edit of the guides was refused.
- When a guide or an entry that stays in the list has a whole number above 9007199254740991 or below -9007199254740991, Studio does not change the guides and gives the reason. A browser cannot keep each such number exactly. You can still remove the guide that has the number, if it is the only entry with such a number. **Layout guides** does nothing until you remove it. Before, an edit of the guides could change such a number without a warning: 1.17.7 stored 9007199254740993 as 9007199254740992.
- A copy of a project has the name that you type. Before, it had the name of its source.
- When Studio cannot confirm that an edit that waits was saved, it does not make a copy of the project that waits behind this edit. The message gives the reason. This includes **Undo** of an agent step in the activity list. Before, the copy was made without the edit, and its message replaced the refusal.
- After the question about the **Undo** or **Redo** of a step of another client, the keyboard is for the page again. Before, no part of the page had it. When the question is above another dialog, **Escape** closes only the question.
- When the **Undo** or **Redo** button goes off after its last step, the keyboard stays at the two buttons, and **Tab** goes on from there. Before, no part of the page had it.

### Known limits

- Layout guides are lines only. They do not follow a later change of the page size or of the margins. Open **Layout guides** again to replace them.
- Studio has no gutters and no own number of columns.
- While another client changes the page again and again without a stop, a press on **Cancel**, on the close button or on a choice in the **Layout guides** dialog can do nothing. **Escape** closes the dialog.
- The command search shows a project as a template only after Studio reads its list of projects again.
- Some keys can change the page when you do not expect it: **Backspace**, **Delete**, the arrow keys, and the keys for cut, paste and duplicate. One **Undo** takes the change back. Earlier releases do the same. This occurs in these cases:
  - A button that has the keyboard goes off or goes away: while Studio waits after **Apply** of styled text or in the dialog of a QR code, after the undo of an agent step, and after **Move page down**.
  - **Settings** is open, or the project picker is open and you clicked its empty border. **Ctrl+Z** also works on the page behind them.
  - **Shift+F10** opens the menu of the layer above **Settings**. These keys then change the layer, but the down arrow key does not.
- Sometimes the message of a refused styled text does not get the keyboard, or loses it when Studio reads the project again. The message stays visible. Earlier releases do the same.

## [1.17.7] — 2026-12-23

**Data safety**

`schemaVersion` stays 1. The document format and the exports do not change. The new request fields are optional, and a request without them works as before. Earlier 1.17 releases open and edit a project of 1.17.7.

The checks ran in a headless browser, on Linux. They did not run on a real screen, on Windows or on macOS.

### Added

- Studio asks before **Undo** or **Redo** takes a step that a different client made or moved. The question shows the kind of change, the page, and who made the change. A second button takes exactly this step. When the project changes again before your answer, nothing happens, and the question shows the new step. When only you change the project, there is no question.
- HTTP and MCP: `expectedTransaction` for undo and redo takes one named step or none. The refusal is `historyStepChanged`.
- HTTP and MCP: the page list has `undoStep` and `redoStep`.
- HTTP: the answer of an undo or a redo has `undoStep`, `redoStep` and the new `revision`.
- HTTP and MCP: the page action `removeUnchanged` removes a page only while its content is the content that you read.
- HTTP and MCP: `expectedRevision` for charts, tables and QR codes. The HTTP answer has the new `revision`.
- HTTP: the answer of an upload has `previousRevision` and `revision`.
- HTTP: the headers `x-assemblash-request` and `x-assemblash-find` find a write again when its answer was lost. The same write with the same id again changes nothing. It gets the first answer, or `requestRepeated` when the server does not have that answer any more. With `?allSteps=true`, the page list has each step that undo and redo can reach.

### Changed

- HTTP and MCP: a page change with `expectedRevision` beside another action than `removeUnchanged` is refused. Before, the field was ignored, and `remove` removed the page.
- The MCP server refuses each check that the running editor is too old for, and names the version.
- An edit, an undo, a redo and the page list take less time. In a project with 1000 steps on one Linux computer, an undo took 5 to 13 % less than in 1.17.6, and the others at least 9 % less. The program is 1.2 MB larger.
- Scripts: the browser checks wait for the new page after a reload. The check of the guides does not read a file that the editor renames.

### Fixed

Each of these faults was also in earlier releases.

- **Undo** and **Redo** do not take a step of a different client without a question, also when that client was faster than the request.
- **Remove page** does not remove a page that a different client changed after the menu opened.
- A new or changed chart, table or QR code, a picture from a file and a background image are not saved on a page that you did not see. Before, Studio compared only the version number, and the same number can come again after an undo.
- When a different client changes the clip of a group, a move of a layer in the group that waits is not saved. For an open menu or dialog, this also applies to the opacity, the blend mode and the effects of the group.
- A file from **Uploads**, from **Add images as pages** and from the templates goes to the page or the project where you opened the file dialog. If a different page shows by then, Studio changes nothing and says so. A file that you drop goes to the page of the drop.
- A layer that you drag in the **Layers** panel takes its place in the list from the start of the drag. When a different client changed the layer or its place in the meantime, Studio changes nothing and says so.
- A press on a button of the toolbar above the page or of the **Properties** panel has its effect when an own edit is saved during the press. Before, the press was lost.
- A press of Space on such a button has its effect when an own edit is saved during the press.
- Two pages can show the same picture. Before, the copy of a page with a picture was empty in Studio, and the export of all pages failed. The saved project was correct.
- In the **Properties** and **Position** panels and in the toolbar, each control keeps the keyboard, and a field keeps the typed text, when an earlier edit is saved. This includes styled text, the form of a slot, the font and the text colour. The keyboard also stays when a different client changes the page. Before, the text was lost, and **Backspace** could delete the layer.
- Two quick changes of one layer stay, such as X and then Y, the stroke width and then the dash pattern, or two effects. Before, the second change put the old value of the first one back.
- When the connection breaks after an edit was saved, the browser can send the edit again. Studio does not call it refused any more, and it saves the quick edits that follow. Before, it dropped them. An uploaded file is in the project one time, and its layer is made.
- A typed decimal point and the place of the caret stay when an earlier edit is saved. Before, `12.5` could become `125`.
- A quick change back to an earlier value is saved. Before, it could be ignored. The same value again makes no undo step.
- When a number is refused, you can type the same number again.
- When a field goes away while you type, the next keys do not delete or move a layer. Click a layer, or press Tab, Enter or Escape, and the keys are for the layers again.
- The text of a gradient that you did not apply stays when an edit is saved. Before, each edit removed it without a message.
- Two quick clicks on the button for a new effect add two effects. Before, the second one was lost.
- A colour that you type is saved with **Enter** or when you leave the field. Before, a part of it could be saved as a step of its own.
- A new width or colour of a stroke keeps its dash pattern and its ends.
- **Redo** is available while an **Undo** waits for its answer. Before, a quick **Redo** was ignored, and the next **Undo** took one step too many.
- In the **Layers** panel, a layer that you drag up takes the place above the layer where you drop it. Before, it went one place too high, or the move to the top was refused.
- The CLI changes an open project with a space or a percent sign in its name. Before, a space was refused, and a name such as `a%20b` could change the project `a b`.
- **Undo** and **Redo** do not look disabled when they are available.
- When styled text is refused while you type in a different field, the keyboard stays in that field.
- When a link to the workspace has a new target, or a different folder has its name, the editor, `assemblash mcp` and the CLI do not save projects, exports, settings, fonts or the tab list there. They say that the folder was replaced. Before, the next edit could write an open project over the project with the same name in the other folder. A workspace that you started as `.` continues to work when its folder gets a new name.
- When you put a backup in the place of an open project, or a different program changes the document or the history of its first page, an edit of this project is refused. It does not go over the new files. Load the page again to open them.
- When the workspace folder or the project folder is replaced during an export, the export is not written into the new folder.
- `assemblash mcp` finds its editor when the name of the workspace folder is not valid UTF-8 text.
- An agent that uses `assemblash mcp` does not work in a different workspace when its editor was killed and the editor of that workspace has the same port. Before, it could change projects there. An editor always reports the complete path of its workspace now. When an older editor gives a relative path, the agent gets an error that says what to do, and nothing changes. A second editor for this workspace does not start.
- The second click of a double click on **Group**, on **Delete** or on the confirmation of an undo does nothing.
- A tap with a finger selects a layer and does not open its menu. A long press opens the menu.

### Known limits

- The question of an undo has the name that a client gives itself. This name is not a proof. Two windows of Studio have the same name.
- When Studio says that an edit on an additional page may not be saved, the next **Undo** can ask, also when only you change the project. This also happens when the answer of an edit was lost and the editor started again. The question then names you.
- When you reload the page while an edit is on its way, the edit can arrive after the reload. The next **Undo** can then ask, also when only you change the project. Nothing is lost.
- The CLI commands `undo` and `redo` take the newest step without a check. The CLI has no option for `expectedTransaction`, `removeUnchanged` or `expectedRevision` of a chart.
- Studio 1.17.7 in a window that stays open while an earlier editor starts again does not undo, redo, remove a page or add a picture from a file. It says that the editor is older.
- When you update from Studio and the earlier editor was started with a relative path for its workspace, Studio can say that it could not confirm the restart. The update is complete. Reload the page to continue.
- Do not change the workspace folder or its link while Assemblash runs. Stop Assemblash first. The check covers the writes that are listed above, and a change directly before a write is not seen. Earlier releases have no check.
- When the link changes while Assemblash starts, some files of the start can go into the new folder. Change the link before you start Assemblash. Earlier releases do the same.
- After a change of the link, the tab list, the page sets and the update status come from the new folder. Start Assemblash again. Earlier releases do the same.
- When you rename the folder of an open project outside Assemblash, its lock file stays in the folder. Close the project first. Earlier releases do the same.
- On a file system without fixed folder numbers, `assemblash mcp` does not always find its editor when the folder name is not valid UTF-8 text. Use a name that is valid text. Earlier releases do the same.
- There is no check of the folder on a network share, on FUSE, on an overlay and on FAT, because the number of a folder can change there. The check of the document and the history works there too.
- On Windows, a change of the document or the history that keeps the size and the time of the file is not seen, and an edit can go over it. Close the project before you put files back. Earlier releases do the same.
- When a backup or a sync program replaces the files of an open project, wait until it is ready before you load the page again.
- When a chart or a picture is refused after its file was imported, the file stays in the assets of the page, as in earlier releases.
- The draft of styled runs is refused when you opened it before an earlier edit of the layer was saved. This was also in earlier releases.
- `snapTo`, `assemblash snap` and `snap_layer` have the canvas and other layers as targets, not a guide. Releases before 1.17.6 cannot read a history with a new target.
- A rotated layer snaps when you move it. When you change its size, it does not.
- The grid and the bleed line do not attract. The lines of other pages do not attract.
- Studio shows the change of a different client after the drag, not during it. If that change moved the dragged layer or removed the line, Studio does not save the move and says so.
- A request that never gets an answer stops the edits after it until you reload the page. This was also in earlier releases.
- The fields for the width, the height, the margins and the bleed are still number fields of the browser, as in 1.17.5.

## [1.17.6] — 2026-12-23

**Snapping**

`schemaVersion` stays 1. The document format, the operation API, the CLI, HTTP, MCP and the exports do not change. Earlier 1.17 releases open and edit a project of 1.17.6.

The checks ran in a headless browser, on Linux. They did not run on a real screen, on Windows or on macOS.

### Added

- Studio: a layer that you move snaps to the guides and the margins, and as before to the page and to other layers. A line shows where it snapped.
- Studio: a layer also snaps when you change its size. The edge that you drag stops on the line, also with **Shift** (ratio) and **Alt** (from the centre).
- Studio: **Snap to guides and layers** in **View options** and in the command search turns snapping off and on. The browser keeps the switch.
- Studio: hold **Ctrl** (**Command** on macOS) during a drag to turn snapping off for that moment. The list of shortcuts has this key.
- **View options** says how to turn snapping off during a drag.
- Studio: the browser asks before it closes or reloads the page while edits wait for the server.
- `scripts/snapping_browser.mjs`, `scripts/queued_edits_browser.mjs` and `scripts/queued_actions_browser.mjs`: browser checks for snapping and for edits that wait for the server. The last one checks each type of edit with a slow server, a different client, a lost answer and a second project.

### Changed

- The nearest line wins. At the same distance the order is: guide, margin, page, other layer. The distance is 6 screen pixels at each zoom.
- Hidden layers do not attract. Hidden guides and margins do not attract. A layer outside the window does not attract.
- An edge of a layer attracts only edges, and its centre only centres. Before, each attracted both, and a page with many layers had a line almost everywhere.
- The snap line is pink, or yellow on a dark page, and 2 pixels wide. Before, it was almost the colour of the page edge.
- A drag of a layer starts after 3 screen pixels. A click with a small movement changes nothing.
- A move without a snap goes in whole pixels during the drag too. Before, only the saved position was rounded.
- A drag of layers stays below the pointer when you scroll or when a panel changes the size of the page.
- During a drag of a layer, no key except the keys of the drag changes the page.
- When a different client changed something else on the page before a move, a change of size or a rotation arrived, Studio reads the page and makes the edit again on top of it. This applies to the pointer and to the arrow keys. Before, Studio refused the edit. A new name or colour of the layer does not stop the move.
- Studio sends each other edit one time, for the page that you saw. If a different client changed the page first, Studio refuses the edit and says so. This now also applies to the guides: 1.17.5 made a change of the guides again.
- After a conflict, the message says that the last change was not saved and that the page shows the current state. The message goes with the next edit that is saved.

### Fixed

- A layer is saved exactly at the line that showed. Before, the saved position of a move was rounded, so a layer could be half a pixel beside the centre of a page with an odd size.
- **Escape**, a lost pointer and a window that loses the focus stop a move and a rotation, and nothing changes. Before, the release still saved the edit, and **Escape** removed the selection.
- A group does not snap to its own children.
- When a group and a layer in it are both selected, a move and the arrow keys move the layer one time. Before, it moved two times.
- The equal-gap line does not move a layer off a line that shows.
- With several quick edits, a layer stays where you put it until all of them are saved. Before, it went back for a moment, and a drag that started then began at the old position.
- Studio saves an edit of a layer only when the layer is as you saw it, or as your own earlier edits made it. Before, a different client could undo a step and change the layer, and Studio wrote over that change.
- When an edit is not saved, the quick edits of the same layer after it are not saved either, and the page shows the state of the server. Before, the page could show a position that was not saved.
- A change of size directly after another edit is saved. Before, a slow connection could drop it.
- The tools above a selection do not take a quick press for the layer below them. Before, a quick move could be lost without a message.
- An undo directly after an edit that was not saved does not take back the step before it.
- An edit that waits goes to the project and the page where you made it. Before, **Undo** and a change of the pages could go to a different project that you opened in the meantime. This was also in earlier releases.
- A text that you type on the canvas does not replace the text of a different client. Studio keeps your text in the editor. A warning stays beside it as long as the layer has another text than the one that you started from. A click outside does not save such a text, only **Ctrl+Enter** does.
- A menu, the position panel, the command search, a dialog and the field for a name keep the layers that they opened for. Before, a slow paste that ended while a menu was open could change the selection, and **Delete** removed the pasted layer. When a different client changed one of these layers in the meantime, Studio changes nothing and says so. This was also in earlier releases.
- A dialog that replaces a chart does not save over the chart of a different client, also when you confirm it again. It says that you must close it and open it again, because it still shows the old chart.
- The tools above a selection, and **Group** and **Delete** in the **Layers** panel, act on the layers that were selected when you pressed the button. A copy that arrives, a different key, a second finger or a press on a different button does not change that. Before, a copy that arrived during a press on **Delete** was deleted in place of the original. When a different client changed, locked or removed the layer after you selected it, the first press changes nothing and Studio says so. This was also in earlier releases.
- **Edit text** in a menu opens the text that the layer has now. Before, it could open an old text and save it over the text of a different client. This was also in earlier releases.
- The page menu keeps the page that it opened for. This was also in earlier releases.
- A new layer does not take the selection away when you select something else before it arrives. This was also in earlier releases.
- Two quick steps of **Bring forward** or **Send backward** move the layer two places. Before, they moved it one place. This was also in earlier releases.
- When the connection is cut during an edit, Studio says so and shows the saved page. It does not send later edits that build on the lost one. Before, the message was a technical text of the browser.
- A double click on a text layer on the canvas opens the text editor. This did not work in 1.17.5.
- The context menu of a layer stays in the window and scrolls when it is too high. It is as wide as its longest label, so no label is cut. This was also in earlier releases.
- A field that lost the keyboard focus without a report of the browser no longer stops the page from showing the changes of other clients. This was also in earlier releases.

### Known limits

- `snapTo`, `assemblash snap` and `snap_layer` have the canvas and other layers as targets, not a guide. Releases before 1.17.6 cannot read a history with a new target.
- A rotated layer snaps when you move it. When you change its size, it does not.
- The grid and the bleed line do not attract. The lines of other pages do not attract.
- Studio shows the change of a different client after the drag, not during it. If that change moved the dragged layer or removed the line, Studio does not save the move and says so.
- **Undo** takes back the last step of the project, also when a different client made it, on a different page or after your click. This was also in earlier releases.
- A new or changed chart, table or QR code compares only the version number of the page. After an undo and a new edit, the same number can come again, and Studio does not see that the page is different. This was also in earlier releases.
- **Remove page** does not see that a different client changed the content of the page after the menu opened.
- When a different client changes the clip of a group, Studio does not see this as a change of the layers in the group.
- A file that you choose in **Uploads** goes to the page that shows when you confirm the file.
- A layer that you drag in the **Layers** panel takes its place from the list at the moment of the drop.
- A quick double click on **Group** makes a group in a group. A quick double click on **Delete** deletes the layer and then says that the last change was not saved. This was also in earlier releases.
- When you tap a layer that is not selected with a finger, its menu opens after half a second, as after a long press. This was also in earlier releases.
- When a copy arrives while you press a button of the toolbar above the page, for example **Duplicate**, the press has no effect. Press the button again. This was also in earlier releases.
- A request that never gets an answer stops the edits after it until you reload the page. This was also in earlier releases.
- The fields for the width, the height, the margins and the bleed are still number fields of the browser, as in 1.17.5.

## [1.17.5] — 2026-12-22

**Guides**

`schemaVersion` stays 1. The document has one new optional field, `canvas.guides`. The `updateCanvas` operation has one new optional field, `guides`. A project without guides keeps its bytes.

Releases 1.0 to 1.17.4 open a project with guides and keep them. They do not show them and cannot change them. Studio, the CLI, HTTP and MCP need 1.17.5 to change guides.

The checks ran in a headless browser, on Linux. They did not run on a real screen, on Windows or on macOS.

### Added

- A page can have guides: horizontal and vertical lines that help you to position layers. The project keeps them. No export, preview or thumbnail shows them.
- Studio: drag a guide from a ruler, drag it to a different place, or drag it onto its ruler or off the page to remove it. **Escape** stops the drag, and nothing changes. One drag is one undo step.
- Studio: **Guides** in the canvas properties lists the guides of the page. Enter a position with the keyboard, also with a fraction, remove one guide, or select **Remove all guides**.
- Studio: each guide has a grip beside the page, because a selected layer can cover the full page. The page buttons and the page name are above the grips. When the rulers are hidden, **Guides** has a button that shows them. The command search has **Add guide**, and finds the guides with "guide" in each language.
- Studio: **Ctrl+Z** and **Ctrl+Shift+Z** also work from a guide field that has no text of its own.
- Studio: a guide position follows the interface language. `1,500` is 1500 in English, and `1.500` is 1500 in German. A text that is no clear number in that language is refused.
- Studio: **Show guides** in **View options** shows or hides the guides. It changes only the view.
- CLI: `canvas set --guides v:120,h:337.5` sets the guides, and `--no-guides` removes them.
- HTTP and MCP: `updateCanvas` and `update_canvas` have `guides`. Omit it to keep the guides. An empty list removes them. A list with a new guide outside the canvas, or with the same guide two times, is refused. A canvas can have 200 guides. See [Guides](docs/document-model.md#guides).
- HTTP: an operation and an operation batch take `expectedRevision`. The engine refuses the change when the page is not the content that you read. A version number can come back after an undo and a new edit. A revision cannot. `GET .../document` answers with the `x-assemblash-revision` header, and a write with `?includeDocument=true` answers with `revision`. See [Automation](docs/automation.md).
- MCP: `get_document_state` answers with `revision`. `update_canvas` and `apply_operations` take it as `expectedRevision`. The CLI has no such check.
- `scripts/guides_browser.mjs`: a browser check for guides. It also compares each export format with zero and with twelve guides.

### Changed

- Each change of the guides writes a history snapshot. With it, releases 1.4.0 to 1.17.4 keep the guides when they undo or redo. A snapshot is a full copy of the document of the page. With 500 simple layers, 300 changes of the guides used 46 MB. An edit that leaves the guides as they are writes no snapshot.
- Undo, redo and the open of a project read only the snapshots that they use. Before, they read every snapshot. With 500 layers and 300 changes, an undo took 8 to 10 ms, and 29 ms in 1.17.4.

### Fixed

- A refused change can no longer come back. When the disk did not accept the snapshot or the document of a change, the engine refused it, but its entry stayed in the history. A later undo or redo, or the next open, showed the refused change. Now the entry goes out of the history again. This was also in earlier releases, for each change that writes a snapshot, for each failed save, and for a page that was added, moved or removed.
- The answer to an edit agrees with the history on the disk, also when the disk fails during the correction. "Refused" means that the entry is gone, and "saved" means that it stays. If the engine cannot know this, it answers `saveUncertain`. The document history and the page changes now use the same code for this. If a sync program replaced the history after such a failure, the engine writes nothing and asks you to open the project again (`projectFilesChanged`).
- Two first exports of a project at the same time both work. Before, one of them could be refused with "No such file or directory", because the other one made the `exports` folder in the same moment. This was also in 1.17.3 and 1.17.4.
- Studio: a change of the canvas form or of the guides does not replace the work of another client that did an undo and a new edit. Studio reads the page again. It then makes the change of the guides again on top of it. It refuses the change of the form when the canvas is different.
- Studio: a refused edit does not bring back an old state of the page that has the same version number.
- Studio: the reason of a refused canvas form goes away when you apply the form again.
- Studio: the bleed line has the colours of the theme. In the dark theme it was almost white.

### Known limits

- Do not let a sync program change a project while it is open for editing. If it replaces the history of the pages in the moment when Assemblash opens the project and repairs a half-written line, that new version is lost. This was also in earlier releases.
- If the disk fails two times in sequence, an edit can be in the history although the open project does not show it. The disk did not confirm the edit, and then it did not let the engine take the edit back. The engine says that the edit may have been saved. It makes no other change of the project before the correction works. If you open the project in a new process before the correction, the edit is there. Earlier releases called this edit refused.
- A snapshot file that was changed by hand, or by a damaged disk, can be used when its checksum does not match. This occurs only if no undo was followed by a new edit before it. The engine cannot refuse such a file: releases 1.17.0 to 1.17.4 write the checksum after the snapshot, and a stop between the two leaves the same files in a healthy project.
- If Assemblash stops during a change of the guides, after the journal entry and before the snapshot, open the project with 1.17.5 or newer first. It writes the missing snapshot. An older release that opens the project first loses this one change of the guides.
- MCP and the CLI refuse a change of the guides when the running editor is older than 1.17.5. The message says so. An MCP server of 1.17.4 or earlier ignores `guides` in `update_canvas` and reports success.
- A change of the canvas size does not move the guides. A guide that is then outside the page does not show on it. It stays in the list of guides.
- Studio shows only the guides of the page that you edit.
- A drag stops at whole pixels. Enter a fraction in the list of guides.
- Layers do not snap to guides.
- The fields for the width, the height, the margins and the bleed are number fields of the browser. They follow the language of the browser, not the language of Studio. They drop a character that they do not know: `12,5` becomes `125` in an English browser. Release 1.17.4 did the same.
- Studio sends the full list of guides. It rounds an integer above 9007199254740991 that a different program added to a guide.
- Studio sends the other edits, such as a layer that you move, with the version only, as before. An import of a file by a different client changes the revision, and it must not stop these edits.
- When a different client changes the page at the same time, the text "The project changed" stays until the next action, also after Studio shows the new state. Release 1.17.4 did the same.

## [1.17.4] — 2026-12-22

**Rulers, margins and bleed in Studio**

`schemaVersion` stays 1. The document format, the operation API and the exports do not change.

The checks ran in a headless browser, on Linux. They did not run on a real screen, on Windows or on macOS.

### Added

- **Show rulers** (**Shift+R**) shows a ruler above the canvas and one at its left. The zero of each ruler is at the edge of the page that you edit, also after a zoom, a pan or a change of the panels.
- **Show grid** shows lines at the numbers of the rulers.
- **Show margins** shows the safe area of a page with margins. **Show trim and bleed** shows the page edge and the bleed edge of a page with bleed.
- **View options** beside the zoom controls holds the four switches. The command search has them too. A switch changes only the view: it does not change the project, its history or an export. The browser keeps the switches.
- The canvas properties edit the margins and the bleed, with one value for all sides or one for each side. **Apply changes** sends them in one operation, so one undo reverts them. **Clear margins** and **Clear bleed** remove them.
- Studio does not send margins that leave no room on the page, one empty side beside a filled one, or text that is not a number. It says why, and the entered values stay.
- **Reset** in the canvas properties shows the saved values again.

### Changed

- A page that has margins or bleed from the CLI, MCP or HTTP now shows its lines in Studio. The rulers and the grid are off until you select them.
- Canvas values that you did not apply stay with their page when you select a layer, go to a different page or undo. Studio says when a different client changed the same value.
- On a narrow window, the zoom controls scroll sideways. Before, some of them were outside the window.

### Fixed

- **Apply changes** in the canvas properties could take back the edits of a different client. After you went to a different tab or page and came back, it sent the old width, height and background together with your change. Now it sends only the fields that you edited. This problem is in 1.17.1 too.
- A colour text that is not complete, such as `#12`, stops **Apply changes** in the canvas properties. Before, Studio applied the colour that you entered before it.
- Text that you entered in a canvas field and did not apply was lost when a different client changed the same page.
- **Apply changes** in the canvas properties looked switched off when it was not.
- The message of the engine about margins that are too large had extra spaces.

### Known limits

- The lines show only on the page that you edit.
- The canvas does not show artwork in the bleed area.
- A new page does not take over the margins and the bleed of the page before it.
- An update from a release before 1.17.4 does not keep canvas values that you did not apply. Studio says so after the update.
- The browser does not give Studio the text of an incomplete number, such as `-`. After a change of page, the field is empty and stays invalid until you enter a number.
- A different message of the engine about refused canvas values is in English in each language.
- In a window of about 900 x 700 pixels, the properties cover the bar with the zoom controls.
- Layers do not snap to the grid, the margins or the bleed.

## [1.17.3] — 2026-12-22

**Export selected pages**

`schemaVersion` stays 1. The operation API does not change. The new export fields are optional.
An export request without the new fields gives the same files as in 1.17.1. The response has one more field, `hash`.

### Added

- An export of some pages of a project. `pageNumbers` takes numbers and ranges, for example `1,3-5`. `pageIds` takes page IDs. The output is in page order. HTTP and MCP use these names. The CLI has `--page-numbers` and `--page-ids`. See [Selected pages](docs/paint-and-rendering.md#selected-pages).
- `expectedPages` (`--expect-pages`) refuses the export when the page list is not the list that you read (`pageListChanged`).
- `separateFiles` (`--separate-files`) writes one numbered PNG, JPEG, WebP or SVG file for each page. If one file cannot be written, no file changes.
- The answer of such an export has `pageIds`, and `files` for separate files. Its warnings have the `pageId` of their page.
- Studio: **Export** has **Current page**, **Selected pages** and **All pages** for a project with more than one page. Select pages with their thumbnails, or type a page range. Several image pages come as one ZIP file.
- Studio: if another program changes the page list while the dialog is open, the export stops. The dialog shows the new list and keeps your pages.
- The page list has `bleed: true` for a page with bleed.
- The answer of an export has the `hash` of each file. `GET .../exports/{file}` sends the hash of its bytes in the `x-assemblash-hash` header.
- `scripts/page_selection_browser.mjs`: a browser journey for the page choice of the export dialog. `scripts/export_formats_browser.mjs` now also exports all pages and selected pages in each format.

### Changed

- Studio: the export dialog starts at the document size. Before, it started at 8K.
- Studio: the PDF export says how many pages it holds.

### Fixed

- Studio: the export dialog showed a text about a render before the export started.
- Studio: the summary and the buttons of the export dialog stay in view in a low window.
- Studio: the result of an earlier choice does not show after you change the choice or close the dialog.
- Exports stay inside the project folder. 1.17.1 and older wrote through a linked `exports` folder to a place outside the project.
- An export never replaces a file of a project, or the file behind a link in the project. The CLI refuses such an output (`exportOverProjectFile`).
- An export over HTTP or MCP, or of selected pages, that fails while it writes keeps the file that was there before.
- MCP: two exports with the same free name at the same time, without `overwrite`, both reported success, and one file was lost. Now one of them gets `exportExists`. 1.17.1 and older have this fault.
- MCP: a cancel message stops an export that waits for another export. The message can come too late. Then the export is completed.
- Studio: if another program replaces the file of an export before the download, Studio shows an error.
- A project whose `pages.json` is missing or damaged never gets the document of another page as its first page. The project gives `pageDocumentMismatch`, and no file changes.
- A duplicate or a new project with a name that is not free gives `409` with the project ID. Before, a folder with other files gave `500` and showed a path of the server. The new code is `projectNameNotFree`.
- `new` in the folder of an interrupted copy says that the folder is not free. Before, it said that another process had the project open.
- Error messages do not name the internal files of a project.
- HTTP and MCP errors about a damaged file name the project, the page and a path in the project. They do not show a path of the server.
- `assemblash mcp --project` does not show the path of the workspace of the computer in an error.

### Known limits

- A project with a damaged `document.json` exports no page. This file holds the project information.
- A CLI export to `/dev/stdout` also writes its status line there, as in 1.17.1.
- On a network file system without locks, and in a directory that you cannot read, two exports with separate files at the same time can mix their files.
- MCP: when the computer gives the server only one processor, the server reads a cancel message only after the export that waits. The export is then completed.
- MCP: a client can send a request and its cancel message together, and the editor answers the request. The cancel message can then arrive first. It has no effect, and the export is completed.
- Two batches of variants with the same names at the same time can mix their files, as in 1.17.1.
- Temporary files (`.export-*.tmp`) can stay when an export is killed, or when its directory is moved or made read-only during the export.
- On Windows, the CLI does not find that an output is a hard link to a file of a project. An export without selected pages then writes into that file.

## [1.17.2] — 2026-12-22

**Zoom, pan and scroll in projects with many pages**

`schemaVersion` stays 1. The document format and the operation API do not change. The page list gets one optional, additive field.

Smoothness was measured in a headless browser without a graphics card, on Linux. It was not measured on a real screen, on Windows or on macOS.

### Changed

- Studio keeps elements and images only for the pages in view and the next page on each side. Before, each page of the project kept both.
- Studio asks for the previews of the visible pages first. It asks for at most two at a time. When the view moves on, it cancels the requests that it does not need.
- Studio keeps the encoded previews of a project with more than one page, up to 64 MiB. A page that comes back into view shows its stored preview at once.
- Each visible page gets a sharp region above 100 % zoom, not only the page that you edit.
- The positions of the pages follow the device pixels of the display.
- The page list of a project with many pages is faster: with 100 pages, 30 ms and not 45 ms on the test computer.

### Fixed

- The SVG export in Studio failed for each project since 1.17.1. `preview.svg` refused the `v` in the URL that Studio sends (400).
- A page folder that holds the document of another page is refused with `pageDocumentMismatch` (422), for each read and each change. Before, Studio could open the other page, and an edit then changed it. An undo or a redo that would bring the document of another page is refused too, and writes no file. Studio also refuses a document that is not the document of the page that it asked for.
- After a change of page, the canvas showed the image of the previous page until the new preview arrived.
- A change to the root page by another client did not show in Studio while you edited another page.
- A page whose preview request failed one time could stay blank. Studio now asks again after a growing wait, at most five times. It also asks again when the page comes back into view. It does not repeat a request that the server refused, for example with 404.
- A page could keep an old image when its version number came back with other content, for example after an undo and a new edit by another client. Studio now compares the `revision` of the page.
- Without the event connection, Studio did not show a change by another client to the page that you edit, when that page is not the root page.
- A deleted page kept its previews in the memory of the browser while its project was open.
- A deleted project kept its previews and page data in the memory of the browser.

### Added

- Each page in the page list has a `revision`: `GET /api/projects/{id}/pages`, `assemblash page list --json` and `list_pages` (MCP). It is an opaque text that names the content of the page. It never comes back for other content. `preview.png` sends it in the `X-Assemblash-Revision` header.
- `scripts/page_view_benchmark.mjs`: a browser benchmark for zoom, pan and scroll with 1 to 100 pages.
- `scripts/page_view_browser.mjs`: a browser check that each page shows its own content during and after zoom, scroll, page changes and edits.
- `scripts/export_formats_browser.mjs`: a browser check that exports PNG, JPEG, WebP, SVG, raster PDF and vector PDF from Studio, in a project with one page and in a project with three pages. It checks the format, the size and the page of each file.

### Known limits

- When one page of a project gives `pageDocumentMismatch`, the page list gives it too. Studio then does not open the project until the files are repaired.
- A server before 1.17.2 sends no `revision`. When Studio polls such a server, a page can keep an old preview. Studio always comes with its own server, so this is not a usual case.
- The memory use of the browser is not lower than in 1.17.1. The stored previews use part of it.
- During a fast scroll, a page that you did not see before can be blank for a short time.
- At 400 % and 800 % zoom, the sharp region of a page with a photo and a shadow can take some seconds.

## [1.17.1] — 2026-12-22

**Pages of a project**

`schemaVersion` stays 1. The operation API changes only by optional, additive fields.
A project with one page has the same files and gives the same results as in 1.17.0.
The oldest build that opens such a project stays the same as for 1.17.0.
A project with more than one page needs 1.17.1 to show and edit every page. An older build opens its root page only.

### Added

- One project can hold more than one page. The root page stays in `document.json`. Each other page is a normal document in `pages/<pageId>/document.json`. `pages.json` gives the order. All pages share `assets/`. See [Pages of a project](docs/document-model.md#pages-of-a-project).
- Page changes: insert a blank white page, insert one page for each image, duplicate, move and remove. Each change is one undo step. Remove keeps the page files, and undo restores the page. `expectedPages` refuses a change to a page list that changed (`pageListChanged`).
- HTTP: `GET` and `POST /api/projects/{id}/pages`. An optional `pageId` on operations, operation batches, asset uploads, `document`, `preview.png`, `preview.svg`, `text-layout`, `overlaps` and `export`.
- CLI: `page list`, `page add`, `page add-images`, `page duplicate`, `page move` and `page remove`. A global `--page <PAGE_ID>` for changes, `show`, `render`, `export`, `bounds` and `overlaps`.
- MCP: `list_pages` and `change_pages`. An optional `pageId` on every change tool and on `get_document_state`, `list_layers`, `get_layer`, `get_canvas_preview`, `render_document`, `find_overlaps`, `export_document` and `import_asset`. The server has 65 tools.
- A PDF export without `pageId` holds every page of the project, in raster and vector mode. The other formats hold the root page, or the page that `pageId` names.
- Undo and redo work on the full project. They reverse the newest step on any page.
- Studio shows the pages stacked in one scroll. Click a page to edit it. The page number and the count show beside the zoom. **Add page** adds a page in one click. **+ Add page** is below the last page, and a small plus between pages inserts a page there. Each page has **Duplicate page** and **Add page** above it. A menu duplicates, moves and removes a page, and adds images as pages. Studio remembers the page that you edit.
- `scripts/project_pages_browser.mjs`: a browser journey for the page controls and the page stack.

### Fixed

- `project export --history` now copies every file in `assets/`, also files that no page lists. A redo in the copy can need an image that the current state does not use.
- `project export` now stops with an error when it cannot read a history folder. Before, it left the folder out and gave no error.
- `new --from` refuses a folder that already has project files: `assets`, `history`, `pages`, `pages.json` or a temporary file of them. A failed copy does not replace or remove files that were there before.
- A copy or an export during a change has one state of the project. It also holds an edit whose save was interrupted.
- An undo whose save was interrupted is completed on the next open. Before, the layer stayed on the canvas.
- A history journal that lost its last line end stays readable after the next change. A save that stopped inside a character, for example `é`, no longer stops the project from opening.
- A copy is not a project until all its files are there. Before, another process could edit a copy that was not complete.
- A new project refuses a folder that has the history of another project, or the files of an interrupted copy. Before, the next open replaced the new project with the old one.

### Known limits

- A build before 1.17.1 opens the root page only. It keeps the other page files unchanged. Its **Duplicate** and its project export copy the root page only and give no warning. 1.17.1 lists the pages that such a copy does not have in `missing`.
- Charts, tables and QR codes go on the root page only (`pageNotSupported`).
- History, activity, templates, variants, the slot and preset lists, and the project preview on **Home** use the root page only.
- An SVG asset cannot become a page (`assetWithoutSize`).

## [1.17.0] — 2026-12-18

**Vector PDF and physical page sizes**

`schemaVersion` stays 1. The document format and operation API do not change.
The oldest build that opens each document stays the same as for 1.16.6.
The CLI commands and MCP tool names do not change. The new fields are optional and additive.

### Added

- A vector PDF. Use `--pdf-mode vector` on `export` and `variants`, `pdfMode: "vector"` in HTTP and MCP, or **PDF mode** in Studio.
  Text is real PDF glyphs from the fonts that you loaded, so a PDF reader can select and search it. The PDF holds only the font subsets that it uses.
  Paths, strokes, gradients, clips, blend modes, charts, tables and QR codes stay vector. Photos stay images.
  A page set shares each font subset across its pages. Print boxes and crop marks work as in the raster PDF. The crop marks are vector lines.
  The default stays `raster`. A request without the option, or with `pdfMode: "raster"`, gives the same PDF bytes as 1.16.6.
- Raster fallback for effects that PDF cannot draw. A layer with a drop shadow, blur, grain, colour adjustment or SVG filter becomes an image by itself.
  The rest of the page stays vector. The fallback uses a fixed resolution, so the bytes do not depend on `scale` or on the page size.
  The export reports each one as a `pdfVectorFallback` warning with the page and the layer.
  The CLI, HTTP, MCP and Studio give the same warnings in the same order.
- `pageSize` (`--page-size`) for both PDF modes: `canvas` (the default), `a4`, `a3` and `letter`.
  The artwork fits the page with one scale, centered, with white padding when the aspect ratio differs. It is never cropped.
  The trim size is within 0.1 mm of 210 × 297 mm, 297 × 420 mm or 215.9 × 279.4 mm. A wider canvas gives a landscape page.
  `print` scales the bleed with the artwork. The mark zone stays 18 pt.
- A `warnings` list in the variants response for a vector PDF batch. The field is optional and absent for every other batch.
  HTTP `POST .../variants`, MCP `render_variants` and `assemblash variants` report it. The CLI prints it on standard error, or as JSON with `--warnings-json`.
- Studio export dialog: **PDF mode** (**Raster** or **Vector**) and **Page size** for PDF. The dialog shows the size in millimeters and the white padding.
  After a vector export, it lists each rasterized layer. English, French and German texts are complete.
- Refusals before any file write: `pdfModeNotSupported`, `pdfModeNeedsPdf`, `pageSizeNotSupported` and `pageSizeNeedsPdf`.
- `pdfPixelLimitExceeded` also covers a vector PDF whose raster fallbacks use more than 400 000 000 pixels, all pages together.
- The PDF baseline workflow and `scripts/pdf_baseline.py` compare PDF bytes on all six targets. Start the workflow by hand. It is not a required check.

### Changed

- A vector PDF page set is not checked against the raster pixel budget at `scale`. A vector PDF does not render a page at `scale`.
  The page limit of 200 pages still applies.
- The Resolution choices of the export dialog look disabled in both themes when the format is SVG or a vector PDF.
  Before, they had the disabled attribute but looked like active choices.

### Known limits

- PDFium and `pypdf` do not extract the contextual ligatures of JetBrains Mono (`!=`, `->`) as source characters. MuPDF does.
- A vector PDF of a page set keeps the parsed pages in memory until it writes the file. The engine has no memory limit for this.
- `width` and `height` in an export result are the pixel size of the first image for a raster PDF, and the rounded canvas size for a vector PDF.
- The automatic text extraction tests check the characters of a vector PDF. They do not check the position of each line.
- The six-target PDF baseline does not compare PNG files with 1.16.6, because a PNG holds the version. It does not compare warnings.

## [1.16.6] — 2026-12-17

**Defect sweep, installation, upgrade and recovery checks**

`schemaVersion` stays 1. The document format and operation API do not change.
The CLI commands and MCP tool names do not change.

### Fixed

- The linux-x86_64 program starts again on Ubuntu 24.04 and other systems with glibc 2.39.
  The 1.16.4 and 1.16.5 programs needed glibc 2.43, because the build used the newest runner image.
  The build now uses Ubuntu 24.04, as the linux-aarch64 build does.
- `add-chart`, `add-table` and `add-qr` accept `--width` or `--height` alone.
  The other side keeps the aspect ratio of the generated graphic. Before, one side alone was refused.
- `add-chart --csv` and `add-table --csv` accept `--text-color`. The table header keeps dark text on its light fill.
  The MCP tools `add_chart_layer` and `add_table_layer` accept `textColor` with `csv`.
  Before, labels made from CSV were always dark grey, and they were almost invisible on a dark background.
- **Settings → Updates** checks that the browser can keep the view before it downloads an update.
  Before, a browser with blocked storage downloaded the whole update and then refused it.
- The server reads a short request body before it refuses the request with 401, 403 or 503.
  Before, Windows could reset the connection, and the client got a connection error instead of the reason.
- The updater classifies a symbolic link by its target. On macOS, a Homebrew link in `/usr/local/bin`
  is now a Homebrew installation. Studio and `assemblash upgrade` tell you to use Homebrew.
  Before, Studio offered an update that the updater then refused as busy.

### Changed

- The release candidate checks are in a separate workflow, `candidate.yml`.
  Each push to a version branch starts it. It does not run the 11 pull request checks again.
- The Windows packaging jobs of the candidate workflow use the executables that the candidate jobs tested.
  A failed packaging job can run again without compilation. The job checks the digests of the executables first.
- Each workflow step has its own time limit. Each job limit adds 120 minutes for the runner queue.
  A job that waits for a runner is no longer cancelled before it starts.
- The candidate workflow upgrades the latest published release to the candidate on five targets.
- The Release workflow no longer saves a compiler cache for a tag. No later run can read that cache.
- `scripts/release_gates.py` shows the release gates of a pull request and the next action.
  `scripts/dev_check.py` runs the local checks that the changed files need.

## [1.16.5] — 2026-12-16

**Studio editing, Windows startup and local updates**

`schemaVersion` stays 1. The document format and operation API do not change.
The oldest build that opens each document stays the same as for 1.16.4.
The CLI commands and MCP tool names do not change.

### Added

- Press **Ctrl+K** or **Command+K** to find actions, layers, projects, templates, fonts and zoom levels.
  Press **?** to see the shortcuts.
- Select a layer to show the selection tools. Drag a numeric label to change a value in one undo step.
- Studio shows document colors, recent colors, blend and effect samples, export presets and more history details.
  The browser saves the panel layout.
- Each project tab can show a preview. `GET /api/projects/{id}/thumbnail.png?view=tab` limits each side to 96 pixels.
- The Windows ZIP includes `assemblash-studio.exe`. It starts the matching engine without a console window.
  The separate `assemblash.exe` remains available for scripts and MCP.
- **Settings → Updates** shows the installation type and stable release.
  A local interactive editor can verify an update, restart and restore the view in the same browser tab.
  A failed start triggers one recovery attempt. Package managers retain control of their installations.
- The Windows installer adds a Start menu entry for the current user.
  It includes repair and removal. Only the optional CLI setting changes the user PATH.

### Fixed

- Click empty space on or around the canvas to clear a selection. Panning and cancelled gestures keep the selection.
- The updater recognizes versioned Windows executables and Linux and macOS archives.
  It keeps recovery files until the supervisor checks the replacement.
- The updater checks each replacement program's version. It restores the previous installation if the version is incorrect.
- On Windows, the updater retries a file rename for up to three seconds if another program locks the file.
- The MCP relay checks the editor process after a restart. It releases local projects during the change.
- Studio and the CLI allow a busy local editor more time to identify itself before they use its workspace.
- Studio reads the shutdown request body before it stops. This prevents a lost reply on Windows.

### Interface size

The `studio.css` file changes from 1,131 lines (70,154 bytes) to 1,152 lines (72,203 bytes).
The measurement uses LF line endings.

## [1.16.4] — 2026-12-15

**Live agent activity in Studio.** Follow changes from people, MCP agents and forwarded CLI commands.

`schemaVersion` stays 1. The document format and operation API do not change.
The oldest build that opens a document is the same as for 1.16.3.
The CLI flags and MCP tool names do not change.

### Added

- The top bar shows connected MCP agents and the active tool.
  Open **Activity** in a project or on **Home**. Select a layer to focus it on the canvas.
- Studio briefly marks a layer that an agent creates or changes. The mark respects the reduced motion setting.
- **Undo agent step** applies only to the newest journal entry.
  The server checks `expectedVersion` and `agentTransaction` together. A later entry prevents the undo.
- `GET /api/events` sends live workspace events. Use `Last-Event-ID` to resume after an interruption.
  `GET /api/activity` returns connected agents and recent edits.
  `GET /api/schema/event` returns the public JSON Schema.
  See the [event contract](docs/live-events.md).
- `GET /api/projects/{id}/history` includes `sequence`, the total journal entry count before the `tail` limit.

### Changed

- Studio follows the stream while connected. After three failures it shows **Polling** and checks every 1.5 seconds.
  Studio returns to the stream when the connection recovers.
- Hosted MCP writes use the client name when the request omits the actor label.
- After a direct write to a closed project, the CLI notifies the local editor to refresh Home.
  `--no-forward` suppresses this notification.

### Fixed

- MCP undo and redo now check a supplied `expectedVersion`, including for a dry run.

## [1.16.3] — 2026-12-14

**Studio Home and the project gallery.** Select Home or the Assemblash logo to see the workspace.
The open tabs keep their order and state.

`schemaVersion` stays 1. The document format and operation API do not change.
The CLI flags and MCP tools do not change.
The oldest build that opens a document is the same as for 1.16.2.

### Added

- Studio Home shows project previews, canvas dimensions, layer counts and modification times.
  Search by name or ID. Sort by name or last edit time. Filter for templates.
  The browser stores the sort order and template filter.
- Select a card to open its project. Use the card menu to duplicate, rename, export or delete it.
  The deletion prompt identifies the project. A disabled card gives the reason the project cannot open.
- Start a project from Instagram 1:1, Slide 16:9, Print A4, Poster 2:3 or custom dimensions.
  **Use template** opens a copy of a project with slots.
- The workspace panel shows connected MCP agents, installed font families and update status.
  It includes the MCP configuration and font controls.
- `GET /api/projects` adds `width`, `height`, `modifiedMs` and `isTemplate` to each readable project.
  It accepts `sort` and `templatesOnly`. See the [gallery requests](docs/automation.md#project-gallery).
- `GET /api/projects/{id}/thumbnail.png?view=gallery` returns a read-only PNG up to 320 × 320 pixels.
  A request without `view` keeps the 240 px width limit.

### Changed

- An empty workspace shows connection help on Home. Select **Connection instructions** to open the full dialog.
- Assemblash rebuilds the disposable workspace index for the new gallery fields.
  A failed cache refresh uses a directory scan.

### Fixed

- Browsing the workspace takes no project locks. Only previews in view load, with up to two requests at a time.
- A saved tab can reopen when its project is outside the first 200 results.
- Selected format, page and resolution controls in Export use the colours of the current theme.

## [1.16.2] — 2026-12-13

**Floating studio shell.** The editor has a new layout. One top bar replaces
the three stacked bars. The canvas fills the window. The tool rail, the
creation drawer and the inspector float over the canvas, and each closes
independently. This is the second release of the 1.16.x series. It changes
the reference interface only.

`schemaVersion` stays 1. Documents and the operation API do not change. No
HTTP route, no MCP tool and no CLI flag changes. The gate goldens do not
change: every export has the same bytes as in 1.16.1.

**Oldest build that opens a 1.16.2 document: the same as for 1.16.1.**

### Added

- A Home button in the top bar. It shows the start screen with the recent
  projects. The open tabs stay open, in their order.
- A command to hide all panels. Press `Tab` while the canvas has the
  keyboard and no text is in edit, or press `Ctrl+.` (`Cmd+.` on macOS), or
  click the button in the zoom control. The same action shows them again.
- A Fonts tool in the tool rail. It opens the font manager.
- Text cards in the Text drawer. Each card shows the style that it adds. A
  new mono caption card adds a 16 px caption in an installed monospace
  family. If no monospace family is installed, it uses the default family.
- Shape cards and a project file grid in the Elements drawer. A click on a
  file adds a layer with that image or SVG.
- Small pictures of image, SVG and shape layers in the Layers list. They
  load only for the rows in view. A document with more than 60 layers shows
  the type icons only.
- The script `scripts/ui_screenshots.mjs`. It captures five views of the
  editor in two themes at three sizes. CI captures the set on Linux and
  keeps it as the `ui-screenshots` artefact.

### Changed

- The project tabs are in the top bar. The project search field is in the
  menu of the add button (`+`), with the command for a new project.
- Fit uses the free area between the open panels. If a panel opens or closes
  while the view is at Fit, the canvas fits again. A zoom that you chose
  does not change.
- At a zoom that you chose, 96 px of the canvas always stay in the free area
  between the panels. Before, the limit used the whole window.
- The toolbar for the selection shows only while a layer is selected. It is
  one row of icon buttons with tooltips. The canvas size and background
  command is the document size button in the zoom control.
- The status bar is gone. The status message is a line at the lower left of
  the canvas. The document size is in the zoom control. The number of
  connected agents is in the top bar. The update question and the update
  notice are floating notices.
- Below a window width of 900 px, the inspector is a sheet at the bottom of
  the window. Before, the compact layout started at 1024 px.
- Up to a window width of 560 px, the tool rail shows icons only. Each tool
  keeps its name for a screen reader and as a tooltip.
- `Escape` closes the open drawer and returns the keyboard to the tool that
  opened it. `Escape` in the menu of the add button closes that menu.
- `Group` and `Delete` in the Layers list show only when they can act.
- The History list marks the current entry and dims the entries that are
  undone.
- The pan hint shows above the canvas and does not show again after the
  first pan of a browser session.
- Panels have thin borders and soft shadows. The palette does not change.
- The smart guides use the focus colour.

### Fixed

- The Remove button in the font manager is fully visible.
- The smoke scripts and `scripts/ui_latency_benchmark.mjs` set
  `open-browser = false` in the test workspace before they start a server.
  Before, `scripts/paint_smoke.py` opened a browser tab at each server
  start.

### Removed

- The workflows `spike-gradient.yml` and `spike-styled-runs.yml`. Both
  spikes are complete.

### Custom style sheet size

The custom style sheet `ui/src/studio.css` had 40,563 bytes in 1.16.1 and
has 59,010 bytes in 1.16.2. The interface kit supplies every control.
The custom rules are for the layout, the surfaces and the canvas.

## [1.16.1] — 2026-12-10

**Fast canvas zoom.** Zoom and pan in the editor move the image that is
already on the screen, and the sharp image comes after the gesture. The
editor asks the engine for the visible part of the canvas only. The engine
keeps the parsed picture of a document between requests. On a test document
of 3000 × 3000 pixels with twelve large photos, a wheel zoom was sharp after
8.3 seconds in 1.16.0 and is sharp after 0.4 seconds in 1.16.1. The preview
route has two new optional parameter groups. This is the first release of
the 1.16.x series, which changes the editor in steps.

`schemaVersion` stays 1. Documents and the operation API do not change. No
MCP tool and no CLI flag changes. The gate goldens do not change: every
export has the same bytes as in 1.16.0.

**Oldest build that opens a 1.16.1 document: the same as for 1.16.0.**

**Version numbers from this release.** A PATCH release (`1.16.1`,
`1.16.2`, …) can contain improvements and small additions, not only defect
fixes. A MINOR release contains a large new feature. A change that breaks
the document schema or the operation API is a MAJOR release, as before.
`CONTRIBUTING.md` has the rule.

### Added

- Region previews. `GET /api/projects/{id}/preview.png` takes `x`, `y`, `w`
  and `h`, in document units, and returns that rectangle of the canvas only,
  at `round(w × scale)` by `round(h × scale)` pixels. Send all four or none.
  The region must be inside the canvas, `scale` is at most 32, and the image
  is at most 4096 by 4096 pixels. A region shows the same picture as the
  same rectangle of the full preview. When a blur, a shadow or a nested
  group needs pixels from outside the region, the engine renders a larger
  area and sends only the region. New refusals, all with status `400`:
  `invalidPreviewRegion`, and `previewTooLarge` when the image is too large
  or when no area inside the limit gives the correct pixels.
- `encode=fast` on `preview.png`: the same pixels in a larger file, made in
  less time. A value that is not `fast` is refused with
  `invalidPreviewEncoding`. Without a region and without `encode`, the
  preview keeps the same bytes as the PNG export at that scale.
- The region parameters and `encode` are a stable part of the HTTP API from
  this release. `docs/automation.md`, part "Preview parameters", has the
  rules.
- A pasteboard round the canvas. The canvas can go almost out of the view in
  each direction, so that each corner can come to the middle of the screen.
- The largest zoom is 800 %. It was 400 %.

### Changed

- Zoom and pan no longer wait for the engine. During a gesture the editor
  moves and scales the image that it has. It asks for a new image when the
  gesture ends, and only for the newest view: a request that a newer view
  replaced is cancelled.
- Above the size that the whole-canvas image gives, the editor shows a sharp
  image of the visible part over a softer image of the whole canvas. The
  whole-canvas image is at most 2048 pixels on its longest side. During a
  drag on a large canvas, the image can thus be softer than in 1.16.0 until
  the drag ends.
- The engine keeps the parsed picture of up to four documents, and up to
  64 MiB of finished preview images. A second request for the same document
  does not parse it again, and requests that arrive together share one
  parse. An edit, a font change, an asset change, or a project close makes
  the kept data invalid.
- The engine renders at most two new previews at the same time. Other
  preview requests wait. A preview that the engine has kept is sent at once.
- The rasterizer and the PNG encoder are compiled for speed and no longer
  for size. The binary is about 4 % larger. The bytes of every export stay
  the same.
- Space is the pan key only where it cannot be another key. Space pans when
  the canvas has the keyboard, or after a click on a button while the
  pointer is on the canvas. When the keyboard moved the focus to a button,
  Space presses that button; before, Space did nothing there. Space does not
  pan while you type, or while a dialog or a menu is open.
- A click on the canvas takes the keyboard focus. A text field that was in
  use commits its value on that click.
- The scroll bars of the canvas show at a zoom level that you chose, and
  not at "Fit".

### Fixed

- A whole-canvas preview had no size limit. A large `scale` could make the
  engine use all the memory of the machine. Now the image is at most 16384
  pixels on a side and at most 128,000,000 pixels. A larger request is
  refused with `previewTooLarge` before the engine renders. A smaller
  preview has the same bytes as before.

## [1.16.0] — 2026-11-29

**Bulk data, project copies, and the agent workflow.** Variants come from a
CSV file. A project can be copied with fresh ids, or exported as a plain
copy. An agent can import an image over MCP, apply several operations as one
change, and give a clip and effects when it creates a layer. CLI changes go
to a running editor. The MCP tool count goes from 60 to 63, and `tools/list`
is about 30 % smaller.

`schemaVersion` stays 1. The operation API stays compatible with 1.0.

**Oldest build that opens a 1.16.0 document: 1.0**, with one exception. A
text layer with a negative `letterSpacing` opens only in 1.16.0 and later.
Older builds refuse it with `invalidDocument`.

### Added

- Warning `textMissingGlyph`. A plain text layer has a character that its
  font face has no glyph for. The warning gives the layer, the first such
  character and its `U+` code. Before, the renderer drew that character from
  another loaded font, or as an empty box, and the export reported no
  warning. Exports and the write responses of HTTP and MCP report it.
  Layers with styled runs or justified text still refuse the character with
  `missingTextGlyph`.
- Project lists have a new field `unreadable`: one `{id, reason}` for each
  project that this build cannot read. `GET /api/projects`,
  `GET /api/projects/recent` and MCP `list_projects` send it. It is always
  present, and empty when every project loads. The project picker in the
  editor shows each such project as a row that you cannot select. The row
  shows the reason when you hold the pointer on it.
- `assemblash project export <P> --to <FOLDER>`: a plain copy of a project
  with the same ids, for a folder outside the workspace, for example a Git
  folder. It writes `document.json` and the asset files the document lists,
  each checked against its hash. `--exports` and `--history` add those
  folders. It never copies the lock file. The folder must not exist, or must
  be empty.
- Project copies with fresh ids. `assemblash new <P> --from <SOURCE>`,
  `POST /api/projects/{id}/duplicate` (`{id, name?}`, `201`, or
  `409 projectExists`), and MCP `duplicate_project`. The copy has the same
  layers, slots, assets and canvas, fresh document, layer and asset ids, and
  an empty history. Every reference to an old id follows, also in fields
  this build does not know. Each asset file is copied and checked against
  its hash. A PNG export of the copy is the same PNG as one of the source,
  apart from the document id, which each PNG export records. In the editor,
  Settings, part "Project actions", has a "Copy project" button. It asks
  for the new name, makes the copy and opens it.
- Variants from CSV. `assemblash variants --csv <FILE>`, and `csv` instead
  of `variants` in `POST /api/projects/{id}/variants` and MCP
  `render_variants`. The first row holds the column names: `name` gives the
  file name of each variant, and each other column is a slot name. An empty
  cell gives no value. A column that is not a slot name is refused with
  `templateRefused` before anything renders, and `details.column` names it.
  A CSV with no `name` column is refused with `invalidCsv`. The same values
  as CSV and as JSON give the same files. The editor's template panel loads
  a `.csv` file as well as JSON, through the new route
  `POST /api/projects/{id}/variants/csv` (`{csv}` in, `{variants}` out). The
  route uses the same rules and renders nothing.
- `POST /api/projects/{id}/variants` takes `preview`, the longest side in
  pixels (16 to 1024) of one small PNG of each variant. The answer then
  has `previews`: one `data:image/png;base64,` URL for each variant, in the
  order of `variants`. A preview is never larger than the file. The files
  in `exports/` and their hashes do not change. A `pdf` batch, or a side
  outside the range, is refused with `invalidPreview`. The CLI and MCP do
  not have this field.
- MCP tool `apply_operations`: `label` and `operations`, and the usual
  `expectedVersion`, `dryRun` and `actor`. It applies 1 to 500 operations of
  the operation schema in order, as one change: one version check, one
  history entry, one undo step. If one operation is refused, nothing
  changes. `created` lists the new layer ids in order. The limits are the
  same as for `POST /api/projects/{id}/operation-batches`.
- MCP `add_shape_layer` and `add_image_layer` take optional `clip` and
  `effects`, with the same values as `update_layer`. The tool sends the
  create and the update as one change, so one undo removes the layer. The
  `create` operation does not change.
- MCP tool `import_asset`: `filename` and `dataBase64`, and optional
  `project`. It imports an image or an SVG from its bytes in standard base64,
  with the same file-name rule, size limit (64 MiB) and SVG sanitizer as
  `POST /api/projects/{id}/assets`. It returns the asset id for
  `add_image_layer` and `add_svg_layer`. It takes no path. Before, an agent
  could use only an asset that was already in the project.
- `GET /api/version` has a new field `executable`: the path of the running
  program, or `null` when the system cannot give it. Settings, part
  "Application", shows the version and this path.
- A CLI command that changes a project sends the change to the running
  editor when the editor has the project open. Before, the
  command failed with `projectLocked`. The project must be
  `<workspace>/projects/<id>`, and a loopback editor must serve that
  workspace. The output is the same as a local run. Standard error gets one
  line: `assemblash: <project> is open in the editor at <url>; the change is
  sent there`. `--expect-version` goes to the editor. These commands send
  the change: `add-text`, `add-rect`, `add-ellipse`, `add-line`, `add-path`,
  `add-image`, `add-svg`, `set`, `style`, `canvas set`, `undo`, `redo`,
  `align`, `center`, `distribute`, `snap`, `slot define|update|remove` and
  `preset define|delete|apply`. `add-chart`, `add-table`, `add-qr` and
  `regenerate` send it too, with two exceptions: a font option, and `--x`
  or `--y` with no `--width` and `--height`. Then they fail with
  `projectLocked` and a hint. The global flag `--no-forward` keeps the old refusal. The
  `assemblash mcp` relay and the CLI use one shared check for the editor
  (`instance::verified_editor`).

### Changed

- The template panel gallery shows small previews that come with the
  variants answer, and fetches no file to show them. "Download" fetches the
  full-size file. On one Windows machine, with a release build, headless
  Chrome and 50 variants of 1080 × 1080 pixels, the gallery is complete a
  median of 65 ms after the server answers (worst run 95 ms). With the
  full-size files, fetched at the same time, it was 165 ms (worst 189 ms).
  The previews add about 0.5 s to the server time of this batch.
- The MCP `tools/list` answer is smaller: 310 746 bytes instead of
  446 024 with the 63 tools of this release. `get_document_state`,
  `get_history` and `list_presets` advertise no output schema; they still
  return structured content. The warning shape in the output schemas of the
  write tools is inline, with short descriptions. The `Effect` and
  `BlendMode` schema descriptions are shorter. The JSON that the tools send
  does not change.
- A text layer accepts a negative `letterSpacing`, as a run already does. A
  negative value moves the characters nearer. A value that gives a character
  an advance of zero or less is refused with `invalidTextSpacing` when the
  layer renders. The CLI flags `add-text --letter-spacing` and
  `set --letter-spacing` accept a negative number.
  **Releases 1.15.1 and older do not open a document with a negative layer
  `letterSpacing`.** They refuse it with `invalidDocument`, and a project
  list leaves the project out.

## [1.15.1] — 2026-11-29

**Defect fixes on 1.15.0.** The update check works again. Lists say which
projects they leave out. A gradient error names the bad field. No new
capability. `schemaVersion` stays 1. Documents and the operation API do not
change. No route, tool, flag, response field, warning code, or control
changes. The gate goldens do not change.

**Builds 1.10.0 to 1.15.0 find this release only because of its title.**
Their update check reads the version from the release title, and the title
of this release is the bare tag `v1.15.1`. From 1.15.1, the check reads the
version from the release tag.

### Fixed

- The update check failed for every user since 1.10.0. It read the version
  from the release title only, and the titles have the form
  "Assemblash 1.15.0". `upgrade --check`, `upgrade`, and the update notice
  in the editor all failed with "the release feed is unreadable". Now the
  check reads the version from the tag of each feed entry. It uses the
  version in the title only when the entry has no tag. It still skips
  pre-releases and entries with no version.
- A project that a build cannot read was left out of every project list,
  with no message. This happened, for example, when a newer build wrote the
  document. Now each list writes one line on standard error for each project
  that it leaves out:
  `warning: project <id> is not listed: <error>`. This applies to
  `GET /api/projects`, the recent projects in the editor, and MCP
  `list_projects`. In MCP stdio mode, the line goes to standard error, not
  to standard output. The line comes once for each project and file state,
  not on each request. When `document.json` is valid JSON with a supported
  `schemaVersion`, the load error now ends with "it may have been written by
  a newer Assemblash".
- A `linear` or `radial` paint with a bad field gave only "kind "radial" has
  an invalid gradient object". Now the error names the first bad field and
  gives the reason, for example "radial gradient field `center`: invalid
  type: sequence, expected struct GradientCenter". The error code stays
  `invalidDocument`. A run colour gives the same reason.
- The MCP documentation did not say what the tools return.
  `skills/assemblash/SKILL.md` and `docs/automation.md` now describe the
  result of `get_document_state` and the `WriteOutcome` of every change
  tool, with an example of each.
- A new binary could open an older editor that was still running, with no
  message. Now `serve` writes `Assemblash <version> (<executable path>)` on
  standard error at start. A second launch and the `assemblash mcp` relay
  write a warning on standard error when the running editor has another
  version. They still use the running editor. The README tells Windows users
  to keep one copy, and how to find the copies.
- Documentation: builds 1.0 to 1.10 refuse to open a document with gradient
  paints, as the 1.11.0 notes say. Their project lists also leave such a
  project out, with no message. The documentation now says so.

## [1.15.0] — 2026-11-26

**Charts, tables and QR codes as generated layers.**

The engine makes a chart, a table or a QR code from a spec, as sanitised SVG.
The SVG becomes an ordinary `svg` asset and layer, so the renderer and every
export format draw it with no new code. The spec is recorded on the layer, so
the layer can be made again, for example with another chart type. The MCP
tool count goes from 55 to 60.

`schemaVersion` stays 1. The operation API stays compatible with 1.0. Every
change is additive.

**Oldest build that opens a 1.15.0 document: 1.0.** A generated layer is an
`svg` layer, and its recorded spec is one key in the layer `extra` map. An
older 1.x build draws the layer and keeps the key. Only 1.15.0 or newer makes
the layer again from its spec.

### Added

- A new operation, `setLayerMeta`, records structured metadata on a layer.
  The value goes into the payload `extra` map under a reserved key that
  starts with `assemblash.`. An absent value or `null` removes the key. The
  operation refuses a key without the prefix, a value larger than 64 KiB,
  and a protected or read-only layer. A locked layer needs `allowLocked`.
  Undo and redo restore the document byte for byte. The operation schema and
  its TypeScript declarations are regenerated.
- Generators in `assemblash-export`: charts (`bar`, `column`, `line`,
  `area`, `pie`, `donut`, `scatter`), tables (header row, column widths,
  merged cells, borders, fills, stripes, alignment) and QR codes (error
  correction `L`, `M`, `Q` or `H`, margin, module size, colours). A chart or
  table spec can come from CSV text (RFC 4180, at most 1 MiB).
- Labels are glyph outlines from an installed font face, so a generated
  asset holds no `<text>` and needs no font when it is drawn. A label
  character that the face does not cover is refused with
  `generatorMissingGlyph`. The face is part of the input: the layer records
  its family and sha256.
- Equal input gives equal SVG bytes on every release target. Numbers have at
  most two decimals and come from integer arithmetic. Sine and cosine use
  only `+`, `-`, `*` and `/`, not the platform maths library.
- A generated layer is an `svg` layer with its spec under one reserved key:
  `assemblash.chart`, `assemblash.table` or `assemblash.qr`. The record is
  `{ spec, generator, font }`. Adding a generated layer is one transaction,
  and one undo removes it. The asset entry stays in the project, as for an
  upload, because an asset import is not undoable.
- Making a layer again (regenerate) replaces its asset and its record in one
  transaction. It takes a whole new spec of the same kind, or, for a chart,
  only a new chart type. One undo restores the layer as it was. A spec of
  another kind is refused with `generatorKindMismatch`, and a layer with no
  record with `notGeneratedLayer`.
- HTTP: new additive routes `POST /api/projects/{id}/generated-layers` and
  `PUT /api/projects/{id}/generated-layers/{layer}`. The add route takes a
  `spec`, or `csv` (`kind`, `text`, and optional `chartType`, `title` and
  `fontFamily`). With `csv` and no `fontFamily`, the labels use Noto Sans if
  the workspace has it, otherwise the first installed family by name. The
  add route takes `centered` to put the layer in the middle of the canvas.
- MCP: new tools `add_chart_layer`, `add_table_layer`, `add_qr_layer`,
  `regenerate_layer` and `set_layer_meta`. The tool count goes from 55 to 60.
- CLI: new commands `add-chart`, `add-table`, `add-qr` and `regenerate`. Each
  prints the layer id and the asset sha256.
- The reference interface: a "Chart, table or QR code" button in Uploads
  opens a dialog that takes a CSV file, a JSON spec or the QR text. The
  inspector of a generated layer has a chart type control and "Replace
  spec". EN, FR and DE strings.
- New typed refusals: `invalidGeneratorSpec`, `generatorMissingGlyph`,
  `generatorInvalidFont`, `generatorNeedsFont`, `generatorFontMissing`,
  `qrDataTooLong`, `invalidCsv`, `notGeneratedLayer` and
  `generatorKindMismatch`. HTTP answers `422` for a refused spec.
- New dependencies: `qrcodegen` (MIT) and `skrifa` (MIT or Apache-2.0) in
  `assemblash-export`; `rqrr` (MIT or Apache-2.0) as a test-only dependency
  of the CLI.

## [1.14.0] — 2026-11-20

**Project tabs, page sets, print geometry, and PDF, JPEG, and WebP export.**

The reference interface opens projects in tabs. A page set puts projects in
one ordered list. A canvas can hold bleed and margins for print. The engine
exports PDF, JPEG, and lossless WebP, and it exports a page set as one PDF.
A new workspace crate, `assemblash-export`, holds the encoders. The MCP tool
count goes from 53 to 55. A `path` shape now paints its stroke.

`schemaVersion` stays 1. The operation API stays compatible with 1.0. Every
change is additive.

**Oldest build that opens a 1.14.0 document: 1.0.** Older 1.x builds keep
`bleed` and `margins` as unknown canvas fields, and their exports are the
same. Older builds ignore a page-set file and still open each member project.
Only 1.14.0 or newer reads a page set and writes the PDF, JPEG, WebP, and
page-set exports.

### Added

- Project tabs in the reference interface. Open, show, close, and reorder projects in a tab strip under the top bar. Reorder with a drag or with Alt+Shift+Left Arrow and Alt+Shift+Right Arrow.
- Each tab keeps its own selection, zoom, scroll position, panels, template draft, and undo history. Undo in a tab changes only the project of that tab.
- Every open tab follows changes from other clients. Only the visible tab renders previews. A hidden tab that another client changes shows a marker until you show it, and then it shows the change without a page reload.
- A project has one tab only. A second open of the same project shows its tab.
- Closing a tab releases the project lock, so the CLI or another program can write the project.
- The open tabs and their order persist in `open-tabs.json` in the workspace, and the next start restores them.
- HTTP: new additive route `GET` and `PUT /api/open-tabs`. It reads and writes the open-tab list in `open-tabs.json` in the workspace. Each write uses its own temporary file. Keys of the file that this build does not know stay in the file. The request body accepts only `projects` and `active`.
- HTTP: new additive route `POST /api/projects/{id}/close`. It closes one project and releases its lock. The next request opens the project again.
- If a running request holds the project for more than 5 seconds, the close route answers `409 projectOpen`. The project then stays open in the server, with its lock, and a later close can try again. A request for a project that is closing waits for the close. The lock-recovery route refuses a project that is closing.
- The two routes are interface routes only. No document field, operation, or MCP tool changes. `schemaVersion` stays 1.
- The lock-recovery prompt names the tab it belongs to.
- EN, FR, and DE strings for the tab strip.
- Page sets. A page set is an ordered list of projects, in one file for each set: `page-sets/<name>.json` in the workspace, beside `projects/`. An entry names one project or one other set. A nested set adds its pages in place. The file is new. It is not a document field.
- The engine resolves a set to a flat, ordered page list and never drops a page. It refuses a loop and names it (`pageSetLoop`). It lists every missing member (`pageSetMemberMissing`). It refuses a project on two pages (`pageSetDuplicatePage`). It refuses sets nested more than 32 deep and names the chain (`pageSetTooDeep`). Other codes: `pageSetMalformed`, `pageSetNotFound`, `invalidPageSetName`. A set with no pages is valid.
- CLI: new read-only commands `page-set list` and `page-set show <name>`, each with `--json`. These commands and `export --pages` refuse a `--workspace` directory that holds no workspace (no `projects` directory), and create nothing.
- HTTP: new additive read-only routes `GET /api/page-sets` and `GET /api/page-sets/{name}`.
- MCP: new read-only tools `list_page_sets` and `get_page_set`. The tool count goes from 53 to 55.
- Two optional canvas fields, `bleed` and `margins`. Each holds `top`, `right`, `bottom`, and `left` in pixels. The canvas is the trim box. Bleed goes outward and margins go inward. A PNG or SVG export does not read them, and its bytes do not change. An older 1.x release keeps the fields as unknown canvas fields. `schemaVersion` stays 1. The document schema and its TypeScript declarations are regenerated.
- Loading a document never refuses it for its `bleed` or `margins`. A release before 1.14.0 keeps `margins` as an unknown field and can resize the canvas below them, and such a project opens. `updateCanvas` refuses a negative side, and a `margins`, `width`, or `height` that leaves the margins with no safe area. A request that changes neither the insets nor the canvas size keeps them as they are. History replay does not apply these checks. The export of a document whose margins leave no safe area gives one `marginsLeaveNoSafeArea` warning.
- `updateCanvas` takes two new optional fields, `bleed` and `margins`. Omit a field to keep it, and send `null` to remove it, as for `background`. The same fields are on the MCP `update_canvas`. The CLI `canvas set` takes `--bleed`, `--no-bleed`, `--margins`, and `--no-margins`. A value is one number for all sides, or `top,right,bottom,left`. One undo reverts the change. The operation schema and its TypeScript declarations are regenerated. No existing field changes.
- Print proofing: four new export warning codes, `contentOutsideMargins`, `contentInsideBleed`, `assetBelowTargetResolution`, and `marginsLeaveNoSafeArea`, on the CLI, HTTP, and MCP. They come only from a document with `bleed` or `margins`. A document without these fields gets the same warnings as before.
- An optional colour space on the CLI `export` (`--color-space`), the HTTP export (`colorSpace`), and the MCP `export_document` (`colorSpace`). Only `srgb` is accepted. `cmyk` and every other value is refused with `colorSpaceNotSupported`, because professional print colour management is out of scope. No file is written.
- Export formats. The CLI `export`, the HTTP export, and the MCP `export_document` take a new optional `format` field: `png`, `svg`, `pdf`, `jpeg` (or `jpg`), or `webp`. `png` stays the default. A request without the new fields gives the same PNG bytes as before. The CLI takes `--format`.
- Raster PDF. Each page is one image: the PNG pixels of that page. 1 canvas pixel is 1 point. The scale changes the image resolution and not the page size. The file has no date and no XMP metadata, its `/ID` comes from its content, and its producer is `Assemblash`. Text is part of the image and cannot be selected.
- JPEG with a new optional `quality`, 1 to 100, default 90 (`--quality` on the CLI). JPEG has no transparency, so the engine flattens the pixels onto white.
- Lossless WebP, with transparency. A `quality` with `webp` is refused with `lossyWebpNotSupported`, because lossy WebP bytes are not the same on all targets.
- Every format keeps the byte-identity promise: PNG, SVG, raster PDF, JPEG, and lossless WebP.
- Print PDF: a new optional `print` field (`--print` on the CLI), for PDF only. The page gets a trim box, a bleed box from `canvas.bleed`, an 18 pt mark zone, and crop marks. The image covers the trim box only. The bleed area holds no rendered content in this release.
- Page-set export: a new optional `pages` field (`--pages` on the CLI), `<set>` or `<set>:<selection>`, for example `deck:1-3,5`. Pages are numbered from 1 in manifest order, with nested sets expanded. A PDF holds every selected page. Its pages render in parallel and stay in page order. Any other format needs exactly one page. The CLI writes the file to the given path and takes `--workspace`. HTTP and MCP write it to the `exports/` directory of the project in the request. The response gets a `pages` count.
- Limits for a page-set PDF and a variants PDF. One PDF holds at most 200 pages (`pdfPageLimitExceeded`). One PDF renders at most 400 000 000 output pixels, all pages together (`pdfPixelLimitExceeded`). The engine checks both limits before it renders a page. At most 4 threads render PDF pages at one time in one process, and two exports at the same time share them. Each thread loads the fonts and assets of its page. The PDF bytes do not change.
- Page-set exports report the warnings of each page in page order. Each warning gets an optional `project` field. The CLI prints the project as a fourth column.
- Variants (`variants` on the CLI, `POST /api/projects/{id}/variants`, and MCP `render_variants`) take `format`, `quality`, and `name`. `pdf` writes one PDF, `exports/<name>.pdf` or `exports/variants.pdf`, with one page for each variant in order. Each variant in the result gets its `page` number. A `pdf` batch with no variant is refused with `invalidPageSelection` and writes no file.
- `GET /api/projects/{id}/exports/{file}` also serves `.pdf`, `.jpg`, and `.webp` files with their media types.
- New typed refusals: `exportFormatNotSupported`, `lossyWebpNotSupported`, `exportQualityOutOfRange`, `exportQualityNotApplicable`, `printNeedsPdf`, `invalidPageSelection`, `pagesNeedPdf`, `pdfPageLimitExceeded`, `pdfPixelLimitExceeded`, `variantsNameNeedsPdf`, `timestampNeedsPng` (CLI only), and `exportEncodingFailed`. HTTP answers `422`. A refused export writes no file.
- The new formats add no document field and no operation. Release 1.13.1 opens every exported project unchanged. Release 1.13.1 has no `--format`, `--quality`, `--pages`, or `--print`. Its HTTP export and variants routes refuse the new body fields with `400 malformedRequest`. Its MCP `export_document` and `render_variants` ignore the new arguments and write PNG files. `schemaVersion` stays 1. The MCP tool count stays 55.
- New workspace crate `assemblash-export` (Apache-2.0): the raster PDF writer and the JPEG and lossless WebP encoders. The workspace has seven crates.
- The export dialog of the reference interface offers PNG, SVG, PDF, JPEG, and lossless WebP. PNG stays the default and sends the same request as before. A quality control shows for JPEG only. A print option shows for PDF only, and only when the document has bleed.
- The export dialog shows a refusal from the engine as a readable message, for example `lossyWebpNotSupported` or `pageSetLoop`. A refused export offers no download.
- Page sets in the reference interface. The project search lists the page sets of the workspace. Opening a set opens its pages as tabs in manifest order, as one run in the tab strip. Each tab of the set shows its page number and the engine thumbnail of the project.
- A page that already has a tab keeps it and moves into the run. It does not open a second time.
- A set with a loop, a missing page, or another refusal shows a readable message, and no tab opens. A set that would open more than 64 tabs is refused before any page is read.
- From a tab of a page set, the export dialog exports all pages of the set as one PDF (`pages` on the HTTP export).
- EN, FR, and DE strings for page sets, the export formats, and the readable refusals.
- `scripts/page_sets_browser.mjs`: a browser journey for page sets as tabs, one page-set PDF export, one JPEG export, and one refused export. CI runs it on the candidate binary.
- `scripts/ui_latency_benchmark.mjs --export-pages N`: measures a one-page PNG export and an N-page page-set PDF export from the export dialog, and the same PDF request without a browser.
- New third-party dependencies: `image` 0.25.10 (MIT OR Apache-2.0), with only its JPEG and WebP codecs, and `moxcms` 0.8.1 (BSD-3-Clause OR Apache-2.0) and `pxfm` 0.1.30 (BSD-3-Clause OR Apache-2.0), which `image` brings in. `DEPENDENCIES.md` is regenerated.

### Fixed

- MCP: the input schema of `insert_layer_tree` no longer refers to itself. Before, MCP clients that validate tool schemas strictly (Moonshot/Kimi) refused the full tool list. Now the `children` of a group in that schema is an untyped object.
- MCP: the output schema of `get_document_state` no longer refers to itself. In that schema, the `children` of a group is also an untyped object. The returned document does not change.
- MCP: `insert_layer_tree` accepts the same input as before. Groups in groups still work. `schemaVersion` stays 1.
- A `path` shape now paints its stroke. Before, the SVG export omitted the `stroke` and `stroke-width` attributes on the path element, so a stroked path showed no outline. The stroke is centred on the path edge, which is the SVG default. Exports of stroked paths change. No document field or operation changes.
- An export name or a variant name that is a Windows device name (`CON`, `PRN`, `AUX`, `NUL`, `COM1` to `COM9`, `LPT1` to `LPT9`, in any case) is now refused with `invalidExportName` on every platform. Before, the engine accepted such a name, which Windows reserves for a device and not for a file. Project ids already use the same rule. The CLI, HTTP, and MCP use one rule.

## [1.13.1] — 2026-11-11

**Security release: dependency advisories.** This release contains only two
dependency updates. No new capability. `schemaVersion` stays 1. Documents and
the operation API do not change. No route, tool, flag, or control changes. The
gate goldens do not change.

### Security

- Update `rmcp` from 3.1.0 to 3.9.0. This fixes RUSTSEC-2026-0457, RUSTSEC-2026-0461, and RUSTSEC-2026-0462.
- Update `rusqlite` from 0.38 to 0.41, and its bundled SQLite through `libsqlite3-sys` 0.39.1. This fixes RUSTSEC-2026-0459.

## [1.13.0] — 2026-10-24

**Hue rotation and invert.**

- Add `hueRotate` with finite `degrees` and `invert` with `amount` from zero to one.
- Use the existing effect stack across CLI, HTTP, MCP, and reference interface controls.
- Preserve alpha, stack order, undo, protected layers, version checks, and recovery.
- Add EN, FR, and DE control labels and renderer controls for six targets.
- Keep `schemaVersion` at 1. Version 1.12.0 preserves these effects and refuses their rendering.

## [1.12.0] — 2026-10-23

**Styled text, paragraph spacing, justified alignment, and modifier resizing.**

The document schema stays at `schemaVersion` 1.

- Styled text runs support exact font faces and retain unknown nested values during ordinary style updates.
- Paragraph spacing adds finite, nonnegative pixels between explicit paragraphs. The default is zero.
- Justified alignment expands regular spaces between words on eligible wrapped lines. Paragraph-final lines keep their natural width.
- CLI, HTTP, MCP, presets, and the reference interface expose the new text properties.
- Older consumers can ignore paragraph spacing and styled runs. Versions 1.0.0, 1.10.0, and 1.11.0 refuse justified alignment.
- Shift preserves the resize ratio. Image corners preserve the ratio by default and resize freely with Shift.
- Alt preserves the centre. Modifier changes update an active resize without pointer movement.
- A resize uses one undo transaction. Text keeps its font sizes and raw runs.
- Text and unsupported preview combinations keep the authoritative image while the resize outline moves.
- Zero-size boxes, unsupported ancestor transforms, and parent-with-child selections omit canvas resize handles.
- Tokio 1.53.3 fixes RUSTSEC-2026-0386. The dependency inventory includes the patched version.

## [1.11.0] — 2026-10-08

No 1.10.1 was released: no defect was outstanding after 1.10.0.

**Gradient paints, canvas background images, and the Mantine reference interface.**

The document schema stays at `schemaVersion` 1. Existing operation names and solid colour strings stay unchanged.

- Linear and radial gradients apply to backgrounds, text, shape fills, strokes, and presets.
- Gradient stops support colour alpha and separate stop alpha. Writes validate stops and gradient geometry.
- Loads preserve unknown gradient kinds. Edits and rendering refuse their use.
- Line strokes use a nonzero reference box. Markers use separate gradients on their existing geometry.
- Canvas background images support `fill`, `contain`, and `cover`. The canvas colour appears below the image.
- `updateCanvas` sets or clears the background image. Validation and asset pruning include its asset reference.
- CLI paint inputs accept hexadecimal colours, inline JSON, and `@file.json`.
- HTTP and MCP paint inputs accept existing strings and gradient objects. Colour slot values remain strings.
- Gradient shadow colours and image shape fills remain typed refusals.
- Builds 1.0 to 1.10 refuse gradient documents and can refuse journals with gradient operations.
- Release 1.10.0 preserves canvas image metadata during normal loading. Its renderer ignores the image.
- Recovery with 1.10.0 can discard canvas image metadata from newer journal entries. Use 1.11.0 for editing and recovery.
- Undo followed by a new edit keeps the correct history branch. Cached snapshots retain imported asset metadata.
- A refused journal append keeps existing snapshots available. Read-only opening does not change cache association files.
- Per-snapshot associations recover a missing or corrupt cache index. Ambiguous branch snapshots cause a refusal.
- SVG definitions encode unusual layer IDs. Existing safe IDs keep the same output.
- Project creation validates paints through the shared operation layer before it writes project files.
- The reference interface uses one React root and Mantine provider for controls, menus, dialogs, font controls, and login.
- The existing document controller, operation queue, canvas pointer handling, and Rust preview remain connected.
- Appearance supports Light, Dark, and System. System is the default. The browser stores the preference locally.
- Appearance changes do not change document colours. New controls include English, French, and German translations.
- Paint controls support solid colours and gradient JSON. Canvas image controls support asset selection, upload, fit, and removal.
- Generated asset lists embed every browser file and permit only login dependencies before authentication.
- Bundled notices include the locked runtime UI packages and icon font.
- The Mantine layer tree supports hierarchy, keyboard navigation, filtering, and pointer collapse controls.
- Upload controls use Mantine Dropzone and send each accepted file through the existing asset command once.
- Editing controls include ancestor guards. A locked layer still permits its own unlock command.
- Geometry edits update canvas handles immediately. The authoritative response rebuilds the inspector once and starts rendering first.

**Inline document responses for edits.** These response fields are optional.
Existing clients can keep their current requests.

- A write can return the document it produced. `POST …/operations` and
  `POST …/operation-batches` take `?includeDocument=true`. The response
  then carries a `document` field, the same value `GET …/document`
  serves. A client that does not ask sees no change in the response.
- A history read can bound its read. `GET …/history?tail=N` serves the
  newest `N` entries, up to 1000. `position` and `head` always describe
  the whole journal. The read without `tail` stays the whole journal.
- Renders run on the blocking pool. A render, a write, an undo or a redo
  no longer holds an async worker while it rasterizes, journals, or
  writes the document. Previews and reads behind them keep moving.
- Asset data URIs are cached per project. A render reads and encodes each
  asset file once, and the three renders one edit asks for share that
  work. A cache hit returns the same bytes an uncached build made.
- The reference interface keeps its drag preview until the engine's own
  render of the new version arrives. The layer no longer snaps back to
  the older picture between the drop and the render, and a new drag can
  continue from the painted pixels. A refusal takes the painted pixels
  back at once.

## [1.10.0] — 2026-09-25

No 1.9.1 was released: no defect was outstanding after 1.9.0. The sweep ran
on a local release build of the 1.9.0 tree on 2026-09-21. Every 1.9.0
capability probed clean on all three transports.

**Paths, dashes and markers, the in-app update path, and a calmer
interface.**

`schemaVersion` stays 1. The `Operation` union does not grow. Every change
is additive inside existing payloads.

**A shape can be any silhouette.** A new path shape takes an SVG path
string. The accepted commands are `M L H V C S A Z`, in upper or lower
case, with one leading `M` and a closing `Z`. A path holds at most 30
commands and 2048 bytes. A path that breaks these rules is refused with a
message that names the command and its position. The same string can clip
any layer. A stroke can carry a dash pattern, a line cap and a line join.
A line can carry a start and end marker from a fixed set: `arrow`,
`circle` or `none`.

- Presets carry the dash, cap and join fields. Markers belong to the line
  payload, so presets never carry them.
- The oldest build that opens a document with a path shape or clip is
  1.6.0. Builds 1.6.0 to 1.9.x keep the path as written, refuse to draw
  it, and refuse an update that touches it.

**Unknown keys survive one level deeper.** A value this build does not
know inside `clip`, `crop`, `stroke`, `shape` or an effect is now kept as
written. An older build that edits the layer can no longer drop a field a
newer build added there.

**The tool tells you when a new version exists, and can install it.**

- The first `serve` asks once whether to check for updates. The answer is
  stored in `config.toml` as `updateCheck = "off"` or `"notify"`.
- A check sends one request to the release feed of this repository. It
  sends no identifiers and no document data. It runs at most once every 24
  hours, and the result is cached in the workspace.
- `assemblash upgrade --check` prints the local and the latest version.
  `assemblash upgrade` downloads the new version, checks it against the
  release `SHA256SUMS` file, replaces the binary, keeps the old one as
  `.old` until the next start, and restarts `serve`. A failed or
  interrupted download changes nothing and leaves no partial file. An
  install from a package manager gets advice instead of a swap.
- The binary swap keeps executable permissions on Unix.
- The editor shows the answer switch in Settings, and a banner that never
  blocks work. MCP mode never checks for updates.

**The interface has room to breathe.**

- A Settings dialog collects the canvas setup, the follow toggle, the font
  tools and the update switch. It opens from the toolbar.
- The properties panel collapses into sections with clear headers. Spacing
  comes from one documented scale. Transitions run in 140 to 180 ms.
- The layout fits a 13-inch screen. At 1280 by 800 no horizontal scrollbar
  appears, and panels collapse instead of squeezing.
- The font selector lists installed families only. It searches, refuses a
  family that is not installed at the control, and offers the recorded
  weights of the chosen family. The empty state explains the install: one
  download, from the manifest built into the program, only on your click,
  into the workspace font store.
- A project can be renamed and deleted from the editor. A project another
  process holds is never renamed or deleted.

**The reference interface has three languages and clearer content entry.**

- The interface supports English, French, and German. Language choice stays
  after reload. Document values and protocol text keep their original form.
- The compact rail opens Text, Elements, Uploads, and Templates. Elements
  groups shapes, lines, and paths. Uploads accepts image and SVG files.
- Selecting text opens Properties and shows its current font and sample.
  The font picker and Fonts panel show samples from installed font files.
- A protected browser receives an HttpOnly session cookie after login.
  The cookie opens protected pages and API routes. Cross-origin writes fail.
- Seven optional font families show bundled samples before installation.
  Viewing these samples starts no download. The Fonts panel accepts a short
  custom sample.

**Every capability is reachable from both surfaces.**

- Six new MCP tools: `insert_layer_tree`, `install_font_pack`,
  `remove_font_family`, `list_fonts`, `delete_project`, `rename_project`.
  The tool surface grows from 47 to 53 tools.
- A write over plain HTTP returns `warnings` as the MCP tools do. The
  field is omitted when there is nothing to report.
- The CLI gains `add-path` and `set --path --dash --cap --join
  --marker-start --marker-end`.

**Under the hood.**

- The relay cancels local work in flight when it switches to a running
  editor. The old bounded wait stays as a backstop.
- A route conflict at server startup is a typed error, not a panic.
- `scripts/agents_smoke.py` joins the release checklist. It speaks MCP
  over stdio and runs a two-writer stress test.

## [1.9.0] — 2026-09-18

**Interaction responsiveness, and MCP hosted by the editor.**

No 1.8.1 was released: no defect was outstanding after 1.8.0. The sweep ran
on the released windows-x86_64 artefact on 2026-09-16. Every 1.8.0 feature
probed clean on all three transports.

**The interface stops dropping rapid edits.** A fast human lost edits before:
an action that arrived while another was in flight was discarded, with no
message and no journal entry. Every action is queued now. The canvas echoes
an edit at once, and the authoritative render reconciles it.

**The editor hosts MCP.** Before, the editor and `assemblash mcp` were two
processes, and each opened projects for itself. The first one to open a
project locked the other out, so a person with the editor open could not let
an agent work on the same project. Now the editor process serves MCP at
`/mcp` over its own open projects. `assemblash mcp` sends its requests to a
running editor. The editor shows an agent's edits without a reload, and a
dialog in the editor shows how to connect an agent.

`schemaVersion` stays **1** and the `Operation` union does not grow. The
HTTP API gains two routes and the server gains the `/mcp` endpoint; nothing
existing changes shape. **Oldest build that opens a 1.9.0 document: 1.0.**

### Added

- **A serial action queue in the interface** (`ui/src/queue.ts`). Every
  action runs; none is dropped. An error in one action reports and lets the
  next one run. A newer edit that sets the same property of the same layer
  replaces an older one that has not left yet. Different properties never
  replace each other, and a delta — a drag, a nudge, a paste — never
  coalesces: each pointerup stays one journalled transaction.
- **A local echo for transform edits.** The page applies a move, a resize or
  a rotation to its document copy at once, with the same arithmetic the drag
  preview already uses. This is not a second renderer. The engine's pixels
  stay the only truth. A refusal rolls the echo back and shows the error.
- **The preview, presets and history fetches left the serial window.** An
  interaction now waits on the operation and the document read only. On the
  measurement fixture (1920 × 1080, 30 layers, loopback, released 1.8.0
  binary) the blocking path falls from about 124 ms median to about 21 ms;
  the preview fetch was about 80 ms of the old total and now streams behind
  the queue, coalesced to the newest version.
- **Latency instrumentation.** Each interaction records dispatch, wait, run
  and preview-settle timings. Read them from `window.__assemblashPerf`, or
  open the editor with `?perf` for a one-line overlay. The numbers above come
  from this counter's server-side equivalent, measured before the change.
- **Tests.** `ui/queue.test.mjs` covers the queue contract without a browser:
  no drop, order, latest-wins, error isolation, observer safety. Two new
  editor journeys cover the same contract through the real interface: twenty
  rapid nudges produce twenty journal writes and no error, and same-property
  edits under load coalesce to the newest value while different properties
  never do.
- **MCP at `/mcp` on every server** (Streamable HTTP). `assemblash serve` and
  the double-click launch serve it over the same state as the HTTP API: one
  registry of open projects, one lock per project, one writer. An agent and
  the editor edit one project with no `projectLocked`, in one journal, and
  the agent is recorded as an agent. When an agent's session ends, the
  editor's projects stay open. The access token applies to `/mcp` as to every
  route. On a loopback bind, `/mcp` also refuses a `Host` that is not a
  loopback name (DNS rebinding) and a browser `Origin` other than the
  server's own. The server prints the MCP URL on standard error.
- **`assemblash mcp` relays to a running server.** On a workspace, it finds a
  loopback server of the same workspace and forwards the client's messages
  to that server's `/mcp`. It opens no project itself while the server runs.
  It checks about once a second: an agent that started first releases its
  projects when the person starts the editor, and moves back when the editor
  stops, in the same client session. With no server, it serves the workspace
  as before. `--project` does not change.
  - It uses a server only when the server confirms, through
    `GET /api/agent-access`, that it serves the same workspace. A
    `running.json` left by a stopped server, or copied by a synchronised
    folder, can name the server of another workspace on the same port.
  - It sends the workspace access token, also in the check, so a server that
    requires a token is found.
  - When the editor ends an idle session, the relay starts a new session and
    sends the request again.
  - Every request gets an answer: a request whose answer stream ends early,
    or that is open when the relay changes target, gets a JSON-RPC error.
  - A busy editor that misses one check is not left: the relay leaves only
    when the record is gone or three checks in a row fail.
- **"Connect an AI agent" in the editor.** A toolbar button (and a button on
  the start screen) opens a dialog with copy-ready configuration: JSON for
  clients that start a command, TOML for Codex, and the URL. The
  configuration contains the full executable path and the workspace. The
  dialog opens by itself once, on the first launch of an empty workspace.
- **`GET /api/agent-access`** returns `{ mcpUrl, executable, workspace,
  tokenRequired }` for that dialog. It is behind the access check and never
  contains the token.
- **The editor follows other clients.** About every 1.5 s, while the page is
  visible and no action, drag or text edit is in progress, the editor reads
  the project list. When the open project has a newer version, it reads the
  document again through the action queue. A project that an agent creates
  appears in the project list.
- **The interface queue, made safe with other clients.**
  - A newer edit replaces only the last waiting edit with the same key.
    Before, it could replace an older one behind an undo, and the undo then
    reverted a different change.
  - A refused edit restores its echo only while the document is still at the
    version of the snapshot. Otherwise the page reads the document again.
    Before, a refusal behind an accepted edit put an old version back, and
    every later edit was refused as a version conflict. A failure after the
    engine accepted an edit no longer rolls the edit back.
  - Opening a project is a queued action. Actions that were already waiting
    run on the project they were made for.
  - A refused preview (for example a missing font) is reported with its code.
    Refused preset and history reads are reported too. A skipped preview
    releases its image.
  - The page does not follow another client while the person types in a
    field, and it does not rebuild the open project list.
- **A write reports what an agent cannot see.** A change to a text layer
  returns `warnings` with the same codes an export gives, so text that does
  not fit its box is reported when it is written, not only at export time.
- **`textCoveredByLayer`, a new export warning.** A visible text layer that a
  solid sibling layer covers by more than half is reported. This is the
  mistake an agent cannot see in its own render. Boxes are compared upright,
  and only inside one parent, so a design with a shape behind its text says
  nothing.
- **`set_layer_box`, a new MCP tool.** It sets a layer's position, size, and
  rotation in absolute values as **one** transaction that one undo reverts.
  Before, making a text box taller needed `move_layer` and `resize_layer`,
  which is two entries in the history. The `Operation` union does not change:
  the tool sends the existing operations in one batch.
- **`export_document` no longer replaces a file silently.** A name that is
  already there is refused with `exportExists`, unless the call passes
  `overwrite`. The result says `replaced` when it did replace one.
- **The editor shows connected agents.** The status bar says "1 AI agent
  connected" while an agent holds a session. New route
  `GET /api/agent-sessions` returns the count, behind the access check.
- **Ctrl-C stops `serve` gracefully.** In-flight requests finish, every
  project is released, and the instance record is cleared, as when the page's
  button stops it. Before, the process died where it stood.
- **A loopback server with no token refuses foreign web pages, on every
  route.** A `Host` that is not `localhost`, `127.0.0.1`, or `::1` gets
  `403 hostNotAllowed` (DNS rebinding). A request whose `Origin` is not the
  address it was sent to gets `403 originNotAllowed` (cross-site requests).
  Before, only `/mcp` checked this, and the rest of the API did not. A client
  that sends no `Origin` is not affected. A server with a token does not do
  these checks. New `allowed-hosts` in `config.toml` accepts the public name
  of a reverse proxy on the same computer; `/mcp` accepts the same names.
- **An agent does not take the reclaimed-lock notice from the person.** On
  the editor's endpoint, `open_project` tells the agent that a stale lock was
  cleared, and the notice stays for the editor, which shows it once.
- **The relay waits for running requests before it hands projects to the
  editor.** When the relay moves from serving the workspace itself to the
  editor, it waits (up to 30 s) until every request that still holds a
  project has ended, so the editor does not meet `projectLocked`.
- **Tests.** `crates/assemblash-mcp/tests/hosted.rs` runs a bound server with
  `/mcp` mounted and a client written from the specification: interleaved
  agent and person edits in one journal, a stale version, a session that
  ends, a foreign `Host` and `Origin`, the token, the interface routes,
  shutdown with an open event stream, and the agent-access route.
  `crates/assemblash-mcp/tests/relay.rs` runs the real binary twice: the
  relay against a server that holds the project open, and an agent that
  started first, then the editor, then the editor stopped, a record that
  names another workspace, an idle session that the editor ends, and an
  editor that requires a token. Editor journeys cover the dialog, following
  an agent's edit, a refusal behind an accepted edit, a refused preview, and
  typing while an agent edits, and actions that wait while the person opens
  another project; `ui/agents.test.mjs` covers the configuration text, and
  `ui/queue.test.mjs` covers coalescing behind an undo.
  `crates/assemblash-server/tests/site.rs` covers the `Host` and `Origin`
  checks over a real socket, `allowed-hosts`, and a server with a token.
  `crates/assemblash-server/tests/stop.rs` covers the stop handle that Ctrl-C
  uses. The MCP write tests cover warnings on a write, one-transaction box
  changes, and the export refusal; the renderer covers `textCoveredByLayer`;
  a journey covers the connected-agent chip.

### Notes

- **The defect was a silent drop, not a version conflict.** The original
  diagnosis guessed a 409. Reading the landed code showed the interface
  dropped a concurrent action before any request was sent, so a fast human
  could not reach the version check at all. The check still protects real
  cross-client races: twenty concurrent same-version batches against a local
  server answer one 200 and nineteen `409 versionConflict`, and the journal
  gains exactly one entry.
- `queue.js` joins the interface assets the binary embeds (`ui.rs`) and the
  journey fixture's allowlist. `agents.js` joins both too.
- **`projectLocked` no longer tells the reader to delete the lock file.**
  Agents act on error text, and a lock deleted while its process is alive
  gives two writers for one project. On HTTP and MCP the message now says
  that the editor or another agent has the project open. The command line
  names `assemblash unlock` for a process that is gone. The code and the
  `pid` detail do not change.
- The MCP `instructions` tell an agent that a person may have the project
  open in the editor, that an `expectedVersion` conflict is then normal, and
  never to delete a lock file.
- A loopback `assemblash serve` now records itself in the workspace
  (`running.json`), as the double-click launch always did. The relay needs
  the record. A double-click on a workspace that such a server already serves
  now opens that server instead of starting a second one.
- The rmcp feature `transport-streamable-http-server` adds one crate to the
  dependency graph: `sse-stream` (MIT OR Apache-2.0).
- **Security advisory RUSTSEC-2026-0285:** `rustls` moves from 0.23.43 to
  0.23.45, and `rustls-webpki` to 0.103.15. The font installer reaches rustls
  through `ureq`. Render output does not change.
- The CLI tests no longer read `ASSEMBLASH_FONT_STORE` from the environment
  of the person who runs them, so a personal font store cannot change their
  result.
- The server check in `running.json` now accepts only a loopback address, and
  it sends the workspace token when there is one.
- `ASSEMBLASH_MCP_SESSION_IDLE_SECS` sets how long an idle MCP session lives
  on the server, in seconds. The default is five minutes.
- The MCP tool count moves from 46 to 47 with `set_layer_box`.
- The project list in the editor refreshes a label when a project's layer
  count changes, and typing in the project search no longer stops the page
  from following another client.
- README: the full executable path in the MCP configuration, the Codex
  configuration, the macOS first launch without a terminal, and the hosted
  endpoint. The public skill tells agents to prefer the running editor and
  never to delete a lock file.
- Engine behaviour is unchanged. The full Rust workspace suite passes with
  every determinism-gate golden in place, and export bytes do not change.
  The CLI, HTTP and MCP surfaces only gain: the `/mcp` endpoint, the
  `agent-access` route, and the relay. No existing tool, route or argument
  changes shape.

## [1.8.0] — 2026-09-12

**Clipping and cropping.** A layer can mask itself to a rectangle or an
ellipse, an image layer can show one rectangle of its source, and any layer can
mirror horizontally or vertically. Circle avatars, rounded screenshots, and
crops that are rectangles rather than fit modes.

`schemaVersion` stays **1** and the `Operation` union does not grow: all four
values are ordinary `UpdateLayer` fields. **Oldest build that opens a 1.8.0
document: 1.0** — builds 1.0 through 1.7 degrade silently through the `Extras`
capture map. They keep `clip`, `crop`, `flipHorizontal` and `flipVertical`
exactly as written and render the layer unclipped, uncropped and unflipped.

### Added

- **`Layer.clip`: `{"shape":"rect","cornerRadius":N}` or
  `{"shape":"ellipse"}`.** The mask is the layer's transform box, so the clip
  carries no coordinates and `move`, `resize` and `rotate` mean for a mask
  exactly what they mean for the layer. A radius larger than the box clamps to
  a stadium, the same way a shape rect's does. A clip written by a newer build
  is preserved as written and refused when an update touches it.
- **`ImageLayer.crop`: `{ x, y, width, height }` in source pixels.** It
  composes with `fit`: the rectangle is placed into the box as if it were the
  whole image, so `fill` stretches it and `contain` and `cover` work from its
  shape. Out-of-bounds rectangles clamp to the source. A rectangle that shares
  no area with the source is refused typed. A degenerate rectangle is refused
  by validation.
- **`Transform.flipHorizontal` / `flipVertical` (default false).** A mirror
  about the box centre, composed with the rotation — never a negative size,
  which validation forbids. Mirroring text mirrors its glyphs.
- **The CLI, MCP and interface carry all four.** `set --clip-rect`,
  `--clip-radius`, `--clip-ellipse`, `--no-clip`, `--crop X,Y,W,H`, `--no-crop`,
  `--flip-h`, `--flip-v`; MCP `update_layer` arguments `clip`, `clearClip`,
  `crop`, `clearCrop`, `flipHorizontal`, `flipVertical`; one inspector row per
  feature. HTTP needs nothing: `POST /operations` deserialises the union.
- **An imported image now records its pixel size.** A crop is a rectangle in
  the source's own pixels, so the header of a PNG, JPEG, GIF or WebP is read at
  import and its size written to the asset record. A format this build cannot
  measure is imported with an unknown size, and a crop of it is refused by name
  rather than guessed at. An asset's `width` and `height` are pre-existing
  document fields, so this changes no schema.

### Fixed

- **A clip and a shadow on one layer kept the shadow.** The mask is applied
  inside the effect stack. Measured, not assumed: with the mask beside the
  filter, SVG applies the clip after the effect and cuts the shadow off at the
  boundary — 0 ink pixels outside the box against 4390 in the shipped order.
- **A rotated clipped layer is cut to the box its own coordinates name.** SVG
  measures a `clip-path` in the referencing element's user space, so the mask
  carries the inverse of the layer's rotation and stays where the document says
  it is — 2600 ink pixels outside the box become 0 with the inverse.

### Notes

- Four new determinism gates: `clip-rounded` (including a rotated clipped layer
  and a clipped layer carrying a drop shadow), `clip-ellipse`, `crop` (square,
  letterbox, a rectangle clamped to the source, and a scale-2 export), and
  `flip`. Every golden from 1.7.0 is byte-identical.
- The crop is emitted as a nested `<svg>` whose viewBox is the source rectangle
  and whose viewport is the rectangle the fit places it in. The viewBox maps but
  does not crop, so the placement is computed rather than left to
  `preserveAspectRatio`.
- A layer with no clip, no crop and no flip emits the same SVG it emitted in
  1.7.0, byte for byte.

## [1.7.1] — 2026-09-12

**Bugfix release: `font install` now delivers a bold face.** This release
contains only the defect registered against 1.7.0. No new capability. No
`schemaVersion` change. No change to the `Operation` union or any operation
shape. No new surface. No dependency bump. The gate goldens do not change.

### Fixed

- **A store built only through `font install` held no bold face. Every
  `fontWeight: 700` layer then failed with a typed `MissingFont`.** The
  bundled manifest pinned Noto Sans, Noto Serif and Noto Sans Mono as
  variable fonts. The font database sees only the 400 default face of a
  variable font. The 1.7.0 weight field then did not work for install-only
  users. The refusal was honest. It was never a substitution. The manifest
  now also registers a bold (700) face for each of the three `default`-pack
  families. Each new entry pins sha256 to a commit of the notofonts
  distribution. An install of a family now installs every face registered
  under its name. `font install --list` and `GET /api/fonts/catalogue` still
  answer once per family. The byte totals now include the bold faces.
  Rendering does not change. The engine, the goldens, and the typed refusal
  for a truly absent face stay the same.

## [1.7.0] — 2026-09-12

**Typographic control, plus the canonical capability surface.** Bold
headlines, tracked captions, outlined display text, and text that sits where
the box says it should — and one capability listing that every surface reads,
so the DEF-24 drift class (render it but don't advertise it) cannot recur.

`schemaVersion` stays **1** and the `Operation` union does not grow: all five
typography fields are ordinary `UpdateLayer` and create-payload fields.
**Oldest build that opens a 1.7.0 document: 1.0** — builds 1.0 through 1.6
degrade silently through the `Extras` capture map, rendering the regular face
with no spacing, stroke or vertical alignment (per §1.3, that accepted price
of staying additive is named here).

### Added

- **`TextLayer.fontWeight` (100–900, default 400) and `fontStyle` (`normal`
  | `italic`).** Resolved against the caller's font set by *exact face*: a
  family whose bold is not installed is refused with a typed `MissingFont`
  naming family, weight and style — never a silent nearest match, because
  "looks roughly right" is how a wrong render gets trusted. Set everywhere a
  style can be set: `create`, `update`, presets, CLI `set`/`add-text`, MCP
  `add_text_layer`/`update_layer`, and a row in the interface.
- **`TextLayer.letterSpacing` (px, default 0).** Part of measurement, not
  just of drawing: wrapping, `GET /api/projects/{id}/text-layout`, the
  overflow warnings and the export all add it per gap, so the measured line
  and the rendered line are the same line.
- **`TextLayer.stroke` (`{ color, width }`), painted centred on the glyph
  outline with `paint-order="stroke"`** (D5, text half): the fill goes down
  first, so a stroke never eats the letter. A layer with `color: null` and a
  stroke is hollow display text. `update` accepts `null` to clear it, exactly
  like a shape's stroke.
- **`TextLayer.verticalAlign` (`top` | `middle` | `bottom`, default `top`)**
  (D19). `top` is the behaviour every earlier build had — the baseline one
  ascent below the box top — so existing documents render pixel-identically.
- **`TextLayer.color` is nullable.** `null` means no fill, the same bargain
  a shape's `fill` has; `update` clears it with `null`, and an absent key
  still means the pre-1.7 default of black. `null` serializes as `null`,
  never as an omitted key, so a hollow layer survives a round trip exactly.
- **The canonical capability surface.** One listing, in core, fed by the
  same sources the renderer is bound to (`BlendMode::RENDERED` and the
  `Effect` enum), served three ways: CLI `assemblash styles --json`, HTTP
  `GET /api/capabilities`, and the new MCP `list_capabilities` tool. Plain
  `styles` prose output is unchanged. Check it before using a mode or an
  effect: what a build cannot render, it refuses, and now it says so before
  you build the document.
- Four new determinism-gate documents — `text-weight`, `text-stroke`,
  `text-spacing`, `text-valign` — byte-identical across all six targets,
  beside the existing goldens, none of which moved.

## [1.6.1] — 2026-09-11

A defect sweep on 1.6.0. No schema change: `schemaVersion` stays 1, and no
operation, route, tool, flag or control changed.

### Fixed

- **`assemblash styles` now lists `dropShadow`.** 1.6.0 rendered the effect
  but the CLI's discovery listing still named only the five pre-1.6 effects,
  so an agent reading `styles` — the surface agents read to learn what a
  build can do — concluded drop shadows were unsupported and fell back to a
  blurred rectangle behind the layer. The listing is now derived from the
  `Effect` enum in core instead of a literal array in the CLI, a new effect
  variant fails to compile until it is given its line, and the regression
  test asserts every variant by an exhaustive match. The `dropShadow` entry
  documents its four fields (`dx`, `dy`, `blur`, `color`), notes that
  `dx`/`dy` at 0 is a glow, and that an `#rrggbbaa` alpha sets flood opacity.
- **The `add-text --text` and `set --text` help no longer claim `` `\n` ``
  is a line break.** A backslash-n typed at the shell is stored as the two
  characters and renders as such; only `--text-file` produces a real line
  break. The help now says the text is taken verbatim and points at
  `--text-file` for a line break. Behaviour is unchanged — this corrects
  the documentation, not the engine.

## [1.6.0] — 2026-09-09

No 1.5.1 was released: no defect was outstanding after 1.5.0.

A rectangle, an ellipse and a line stop being things you draw elsewhere and
import: they are layers this document draws itself, with fill, stroke and
corner radius as ordinary properties. A drop shadow joins the effect stack,
and a glow is that shadow with no offset rather than a second thing to keep
bit-identical.

### Added

- **Shape layers, a fifth layer kind.** A `shape` layer draws a rectangle, an
  ellipse or a line from the document itself, so a badge, a rule or a panel
  no longer needs an imported file that nothing here can edit afterwards. The
  transform box *is* the geometry — a rect fills it, an ellipse is inscribed
  in it — which means `move`, `resize` and `rotate` mean for a shape exactly
  what they already mean for every other layer, and layout bounds stay the
  box.
- **A line is its box.** `width` is the segment's length, `rotation` is its
  angle, and `height` is layout only: the line runs across the middle of the
  box, left edge to right edge. A second pair of endpoint coordinates would
  have been a second way of saying where a layer is, and every operation that
  moves a layer would then have meant something different for this one kind
  than for the other four.
- **`fill` and `stroke`.** `fill` is the interior paint, `stroke` is
  `{ color, width }`, and either may be absent — absent meaning *no paint*,
  which is SVG's `fill="none"` and not black. A shape with neither is a valid
  document, for the same reason `opacity: 0` is one: an editor has to be able
  to clear one paint before choosing the other.
- **A stroke is painted inward on a rect and an ellipse**, so the transform
  box is the visual box and nothing that reasons about layout has to know
  whether a shape is stroked. A line has no interior, so its stroke is
  centred on the segment instead. A width larger than the shorter side of the
  box fills the shape in the stroke colour, which is the continuous limit of
  the same rule — clamping the box instead would make an over-stroked shape
  vanish entirely one step after it still filled its box.
- **One measured caveat, on strokes thinner than a pixel.** A width below one
  device pixel is drawn as a hairline centred on the geometric edge, and a
  hairline always covers a whole pixel row, so a 0.5-wide stroke spills up to
  half a pixel outside the box on each side. It is deterministic and
  identical on every target, so it is written down here rather than refused —
  but below width 1 the box is not quite the visual box.
- **A `dropShadow` effect**, with `dx`, `dy`, `blur` and `color`. A glow is
  this with `dx` and `dy` at 0: there is no second primitive, because two
  names for one filter would be two things to keep bit-identical for no gain.
  An `#rrggbbaa` alpha becomes the shadow's flood opacity, so a shadow's
  strength is written where every other colour in the document writes it. A
  fractional offset is resampled by the filter and reads slightly softer;
  whole-pixel offsets give the crispest edge.
- **Presets carry `fill` and `stroke`.** A preset that omits one leaves it
  alone, and there is no spelling that clears a paint from a preset: a preset
  says what it sets, and one that could silently remove paint would be a
  different kind of thing.
- **A colour slot may target a shape's fill.** A template's colour slot now
  accepts a text layer or a shape layer and resolves to the right property
  when it is filled — a text layer's `color`, a shape layer's `fill` —
  because those are one question asked of two layer kinds. Stroke colour is
  not slot-able anywhere in 1.x, so a template cannot repaint an edge.
- **CLI `add-rect`, `add-ellipse` and `add-line`**, each taking the `--x`,
  `--y`, `--width`, `--height`, `--rotation`, `--opacity` and `--layer-name`
  flags `add-text` already has. `add-rect` and `add-ellipse` take `--fill`
  (default `#000000`, or `none`), `--stroke` and `--stroke-width`, and
  `add-rect` also takes `--corner-radius`; `add-line` takes `--stroke`
  (default `#000000`) and `--stroke-width` and no fill, because a line has no
  interior to paint.
- **`set` gains `--fill`, `--stroke`, `--stroke-width` and
  `--corner-radius`**, still one operation however many flags are given.
  `--fill none` and `--stroke none` clear a paint, and a colour on its own
  keeps the width the layer is already drawn with. `--stroke-width` on its
  own is refused on a shape that has no stroke to take a colour from: a width
  without a colour is not a stroke, and inventing a colour nobody asked for
  is the kind of quiet guess this engine does not make.
- **MCP `add_shape_layer`**, taking `shape` (`rect`, `ellipse` or `line`),
  `cornerRadius`, `fill`, `stroke` as `{ color, width }` and `name` beside
  the same placement, box and write arguments as `add_text_layer` — taking
  the server from 44 tools to 45. `update_layer` gains `fill`, `stroke` and
  `cornerRadius`, with `clearFill` and `clearStroke` for removing a paint,
  because a JSON null in a tool argument cannot be told apart from an
  argument nobody sent. A layer summary reports `kind` `shape` and a `shape`
  field naming the geometry, so an agent listing layers can tell a rect from
  a line without reading the document.
- **A Shapes row in the reference interface's Add panel** — Rectangle,
  Ellipse, Line — and a Shape inspector with Fill, Stroke, Stroke width and,
  for a rectangle, Corner radius, each row sending exactly one `update`.
  `dropShadow` is in the add-effect menu with all four of its fields, and the
  layer tree shows a shape's geometry in its icon.
- **Two new reference documents in the render gate**, `shapes` and `shadow`,
  so every shape and shadow path is checked byte-for-byte on all six released
  targets rather than only on the machine that wrote it.

### Changed

- **An asset upload may be up to 64 MiB**, the ceiling a font import has had
  since 1.5.0. Until now this route ran under the web framework's 2 MB
  default, so a photograph from a phone was refused for being an ordinary
  photograph. Both upload routes now answer a body over their limit with the
  same JSON error envelope as every other failure — status 413, code
  `payloadTooLarge`, and a message naming the limit in MiB — rather than the
  framework's plain-text refusal, because a client that learned to read this
  API's errors one way should not have to learn a second way for the most
  ordinary mistake an upload can make.

### Fixed

- **A font family literally named `catalogue` or `install` can now be
  removed.** `GET /api/fonts/catalogue` and `POST /api/fonts/install` are
  fixed path segments, and a fixed segment wins over `/api/fonts/{family}`:
  a family with one of those two names could be imported and listed but never
  deleted, and the answer to trying was a 405 with nothing a client could do
  about it. `DELETE` now sits on both paths and removes the family of that
  name.

### Compatibility

- `schemaVersion` stays **1**, and the `Operation` union is additive: one new
  `create` payload for a shape layer and three new `update` properties. No
  existing operation or document field changes shape.
- **1.0 through 1.5 refuse a document that contains a shape layer — the whole
  document, not the layer.** `show`, `history` and every other command exit 1
  with `` unknown variant `shape`, expected one of `text`, `image`, `group`,
  `svg` `` and the line and column where the read stopped. This is the first
  1.x feature that makes a released build refuse a project rather than open it
  with less in it, which is why a new layer kind is a `.0` and is named here
  rather than left to be discovered. There is nothing to migrate and nothing
  to repair in the file: open the project with 1.6.0 or newer.
- **A `dropShadow` effect is the gentler story.** Every 1.3.0-and-newer build
  keeps it in the document verbatim and refuses only the render, with
  `effect "dropShadow" is not one this build renders` naming the layer;
  unrelated edits to the same project still succeed, and the effect is still
  there afterwards. The way back is the same one: render with 1.6.0 or newer.
- **Rounded corners and ellipses are emitted as cubic curves rather than as
  SVG arcs**, so the rasteriser's own arc conversion — which reaches the
  platform's maths library, where two operating systems are free to disagree
  in the last bit — is never on the path to a pixel.
- **A layer that casts a shadow gets an explicit filter region** in user units
  rather than the percentage-of-bounding-box default, which is the wrong unit
  for an offset shadow; the trade-off is that content reaching more than half
  a box beyond the layer's box may have its shadow clipped, while a stack
  with no shadow keeps exactly the region it has always had.

## [1.5.0] — 2026-09-09

No 1.4.1 was released: no defect was outstanding after 1.4.0.

Fonts become something you manage in the interface rather than in a terminal,
and an imported SVG asset drawing text no loaded font can provide stops
exporting a blank space and calling it a success.

### Added

- **A Fonts section in the reference interface's Add panel.** It lists the
  installed families and their faces, imports font files from disk, and removes
  a family. Until now the interface's answer to a missing font was a line of
  text telling you to go and run `assemblash font install …` in a terminal,
  which is not an answer for the person the double-click launch exists for.
  That instruction no longer appears anywhere in the interface.
- **Import takes TTF, OTF, TTC, OTC, WOFF and WOFF2.** A WOFF or WOFF2 file is
  decompressed on import and stored as the sfnt bytes it carries, so the hash
  in the index describes the file that is actually on disk rather than the
  container it arrived in.
- **Removing a family asks first**, and the confirmation says what will happen:
  a project using that family reports a missing-font error until the family is
  imported again. Removal touches the font store and nothing else — not the
  operating system's fonts, and not the file you imported from.
- **One button installs the bundled `default` pack** — Noto Sans, Noto Serif
  and Noto Sans Mono — offered only when the store is empty. The button says
  what it will download, and nothing is fetched until it is pressed.
- After an import, an install or a removal, the font picker and the canvas
  refresh immediately. There is no restart.
- **The font store now has an HTTP surface**, under the same access-token rule
  as every other route:
  - `GET /api/fonts` returns `{ families, faces }`. `faces` is new and
    additive; `families` is unchanged.
  - `POST /api/fonts?filename=<name>` takes the raw bytes, up to 64 MB, and
    answers `201 {imported, families}` — or `200` when those exact bytes were
    already stored, because importing the same file twice is not an error. The
    refusals are `400 unsupportedFontFormat`, `400 invalidFilename` and
    `422 invalidFont`. Concurrent imports are serialised in the server, so two
    uploads that arrive together cannot cost one of them its index entry.
  - `DELETE /api/fonts/{family}` answers `200 {removed, families}`, or
    `404 unknownFontFamily`.
  - `GET /api/fonts/catalogue` reports what the bundled manifest offers:
    `packs`, and `families` with a license and a byte size, so a caller can
    show the cost before anyone agrees to it.
  - `POST /api/fonts/install` with `{"pack":"default"}` or `{"family":"…"}`
    answers `201 {installed, families}`, `404 unknownFontFamily`,
    `404 unknownFontPack`, or `502 fontInstallFailed`. **This is the one route
    that reaches the network, and it does so only on this explicit request.** A
    pack install is atomic: every file is downloaded and hash-checked before
    any of them is stored, so a download that fails partway leaves the store
    exactly as it was rather than holding half a pack. An unknown key in the
    install body is refused, following the 1.4.0 rule.
- **`serve --reclaim-stale-locks`, and the same flag on `mcp`.** A lock file
  now records the machine that wrote it (`host`) beside the pid. With the flag
  on, the server reclaims a project lock by itself only when the lock names
  this machine and the process it names is provably gone; every reclaim is
  reported — a line in the server log, a notice in the interface, and a
  `lockReclaimed` export warning wherever there is an export result to carry
  one. The flag is off by default and switched on by the double-click /
  `--friendly` launch, which is the case with nobody at a terminal to run
  `assemblash unlock`. A lock written on another machine, or written by an
  older build and so carrying no `host` at all, still needs a person: the
  interface's confirm dialog and `assemblash unlock` are unchanged. The reason
  is the synced folder — a project directory that syncs between machines can
  hold a lock whose pid belongs to a different computer, where that number
  proves nothing.

### Changed

- **An imported SVG asset whose text no loaded font can draw is now refused
  rather than exported blank.** Since 0.x, rendering an SVG asset containing
  `<text>` with no matching font produced a file with that text simply missing:
  exit 0, zero ink, and a document that looked finished. That was the behaviour
  on the HTTP, MCP and interface paths and on CLI `--font-store`, while CLI
  `--font-dir` drew the text — so the same document produced two different
  pictures depending on how its fonts were supplied. This is the same argument
  1.3.0 made about an operation carrying a property it does not define: a
  success that did nothing is a false success, and the fix is to stop reporting
  it as one.

  1.5.0 refuses the render with a typed error naming the asset id and, where
  there is one, the family. The rule it applies: an asset draws text only if
  every `<text>` in it names at least one non-generic font family the render
  loaded. Text that names no family, or only a generic one (`serif`,
  `sans-serif`, …), is refused too, because the pinned store never holds the
  renderer's fallback family — such text is guaranteed to draw nothing.

  **A document that used to export blank but successfully now refuses.** Name a
  loaded family in the asset, or outline the text before importing it. On the
  CLI the exit status is non-zero and no file is written; over HTTP it is
  `422 renderFailed`; over MCP it is a tool error.
- The `svgAssetTextWithoutFont` export warning added in 1.3.0 is kept as a
  code, but it is no longer produced for this case. The refusal happens first,
  so there is no export result for a warning to sit in.

### Compatibility

- `schemaVersion` stays **1**, and the existing `Operation` union is unchanged.
  This release adds no operation and no document field.
- **1.4.0 opens every project 1.5.0 writes**, and so does every earlier 1.x
  build, because nothing about the on-disk document changed. The only new data
  written anywhere is the optional `host` in a lock file, which 1.4.0 reads and
  ignores.
- `faces` on `GET /api/fonts` is additive, and the other four font routes are
  new. No existing HTTP route, CLI flag, subcommand or MCP tool changed shape.
- **The one thing you may notice on an existing document is the SVG-text
  refusal.** A project that exported successfully while an SVG asset drew text
  in a family no loaded font provides will now refuse to export. Nothing in the
  document changed and there is nothing to migrate: load the family the asset
  names, name a loaded family in the asset, or outline its text and import it
  again. 1.4.0 still exports the same project blank.

## [1.4.0] — 2026-09-05

### Added

- Canvas editing through the reference editor, `assemblash canvas set`, MCP
  `update_canvas`, and HTTP `updateCanvas`. Width, height and background change
  in one undoable operation. Omitting background preserves it; explicit JSON
  `null` or CLI `--no-background` clears it.
- Nine resize anchors position existing content without scaling layers. The
  default `top-left` leaves positions unchanged. An anchor that would move
  locked, protected or read-only content refuses the entire operation.

### Fixed

- Unknown top-level properties are refused across all operation variants.
  Typed HTTP JSON request envelopes also reject unknown fields, so misspelled
  version, actor or export options cannot silently take their defaults.

### Compatibility

- `schemaVersion` remains 1; the document fields and existing operation shapes
  are unchanged. The operation union gains `updateCanvas`.
- **Upgrade before reopening a project whose history contains `updateCanvas`.**
  The released 1.3.1 binary refuses both `show` and `history` with a corrupt
  journal error naming the line and unknown operation. Undoing the change does
  not remove that journal entry. Keep the newer binary; do not edit or delete
  the journal to work around the refusal.

## [1.3.1] — 2026-09-05

A bugfix release on 1.3.0. Every defect is in the test and CI harness rather
than in anything the program does, so this release changes no behaviour at
all — and that is worth saying plainly rather than dressing up. One test could
pass for the wrong reason, another could fail for the wrong reason, and a run
could hang instead of reporting anything at all; a suite that does any of those
is not evidence about a release, which is the only thing a suite is for.
Nothing new was added, and this is the 1.3 release to install.

### Fixed

- **The Model Context Protocol tests could pass against a binary built from
  older code.** They drive the real `assemblash` executable as a child process,
  which is the point of them, but the executable belongs to a different crate
  from the tests, so `cargo test -p assemblash-mcp` never rebuilt it: the tests
  ran against whatever an earlier `cargo build --workspace` had left on disk.
  Removing a tool from the source and running them still passed. They now build
  the binary themselves, once per test process and into the profile they were
  built for, and the same removal now fails as it should.
- **A test's minimal HTTP client waited for the connection to close instead of
  for the response to finish**, and intermittently failed with `Connection
  reset by peer` on macOS after the server had answered it perfectly well. A
  host that closes a connection with anything still unread in its receive queue
  must send `RST` rather than `FIN`, so a client still reading at that moment
  sees a reset instead of an end. It was `POST /api/shutdown` that exposed
  this — its handler takes no body extractor, so the body the test sends is
  never read — and the failure was a matter of kernel timing, which is why the
  same commit passed and failed on the same runner twenty minutes apart. The
  client now reads until the message is complete, by `Content-Length` or by the
  chunked terminator, and stops there. All four copies of it are fixed, and a
  new assertion checks that completeness is decided by framing rather than by
  the close.
- **A test run could hang for the best part of an hour instead of reporting.**
  The browser journeys for the reference interface passed all twelve of their
  assertions and then failed while removing the temporary Chrome profile:
  Chrome's helper processes outlive the one the test signals and were still
  writing into the directory being deleted. That failure came from the first of
  two cleanup steps and so skipped the second, which left the fixture web server
  listening — an open handle that keeps Node alive with nothing left to do. The
  run sat silent until somebody cancelled it by hand, and a hang reports
  nothing, which is worse than a failure. Removing the profile now retries and,
  if it still loses the race, says so rather than failing a run that has already
  made every assertion it came to make; the fixture server is closed whatever
  happens before it; and every wait in the journeys — a condition in the page, a
  DevTools command, the browser's launch handshake, the sockets at either end —
  now has an upper bound that fails the test naming what it was waiting for.
  Every job in both workflows also carries a time limit, so nothing else of this
  kind can sit unreported either.

- **Release validation now exercises the executable through CLI, HTTP and
  MCP on all six supported targets.** The same smoke test runs before release
  and against checksum-verified archives downloaded after publication. It
  checks matching PNG bytes and warnings, refusal without mutation, actor
  attribution, undo and overlap queries.

### Compatibility and safety

- `schemaVersion` stays **1**.
- The existing `Operation` union is unchanged, and no operation changed shape.
- No CLI flag or subcommand, HTTP route, MCP tool or interface control was
  added, changed or removed.
- **A document written by 1.3.0 is unchanged by this release**: it loads and
  saves identically, and renders the same pixels. Export bytes include the
  renderer version, so their metadata changes to 1.3.1. No generated
  artefact moved — not the generated schema, not the TypeScript declarations,
  not the interface bundle. Every change in this release is a test or a CI
  workflow, apart from the version number and a comment in a manifest.
- No server, engine or interface code was touched. In particular the socket
  behaviour behind the second fix is the server's correct response to
  `Connection: close`, and it was left alone.
- Every renderer gate golden is unmoved. No dependency was bumped.

## [1.3.0] — 2026-09-04

Nothing new that the engine can draw; everything it could already draw becomes
reachable from every interface. A layer property only the HTTP API could set is
now a CLI flag. A query only the CLI could answer is now an HTTP route and an
MCP tool. An export now says what it could not do well instead of staying
quiet. And an operation carrying a property it does not define is refused,
where it used to be accepted and silently discarded.

### Added

- **`assemblash set`**, one command for every updatable layer property:
  `--name`, `--x`, `--y`, `--width`, `--height`, `--rotation`, `--opacity`,
  `--visible`, `--locked`, `--blend`, `--effects`, `--effects-file`, `--text`,
  `--text-file`, `--font`, `--size`, `--color`, `--align`, `--line-height`,
  `--fit`, `--asset` and `--allow-locked`. However many flags an invocation
  carries, it is one `update` operation: journalled once, undone once. Position
  and size flags are merged into the layer's current transform, so `--x` alone
  moves without resizing, and `--name ""` removes a name. `assemblash style` is
  unchanged and now calls the same builder, so the two cannot drift.
- **`--line-height` on `assemblash add-text`**, and **`lineHeight` on the MCP
  `update_layer` tool** — the last updatable property those two surfaces could
  not set.
- **Export warnings.** An export now reports what it could not do well:
  `wordBrokenMidWord` (a single word too wide for its box, split to fit),
  `textOverflowsBox` (laid-out text taller than the box holding it) and
  `svgAssetTextWithoutFont` (an imported SVG asset drawing text in a family no
  loaded font provides). Each carries `code`, `message` and, where one applies,
  `layerId`. `POST /api/projects/{id}/export` and the MCP `export_document`
  result carry a `warnings` array; the CLI prints one line per warning on
  stderr, or the whole array as JSON on stdout with the new `--warnings-json`
  flag on `render` and `export`. A warning is advisory: it changes no pixel and
  no exit status.
- **`GET /api/projects/{id}/overlaps`**, returning `{"pairs": …}` in the same
  order as `assemblash overlaps`, narrowable with a repeated or
  comma-separated `?layers=`. A layer id that is not in the document is
  refused, not ignored.
- **Four MCP tools — `create_project`, `add_svg_layer`, `render_document` and
  `find_overlaps`** — taking the server from 39 tools to 43. `render_document`
  returns the same SVG the HTTP preview route serves; `find_overlaps` returns
  the same pairs as the CLI and the new route; `add_svg_layer` draws an asset
  that was already imported, because a layer can only ever draw a sanitized
  one.
- **Positional output paths on `assemblash render` and `assemblash export`**,
  beside the existing `--out`, and both now print the written path and its
  `sha256:` digest as one tab-separated line on stdout — the same digest form
  `variants` already prints — so two interfaces can be compared without
  hashing the files.
- **Positional input files on `assemblash add-svg` and `assemblash
  add-image`**, beside the existing `--file`, matching `assemblash font add`.
- **`assemblash preset define --properties-file`**, so a preset's JSON can come
  from a file rather than from a shell that may rewrite it on the way through.
- **An SVG choice in the reference editor's export dialog.** Choosing SVG
  downloads the engine's vector render and disables the resolution row, since a
  scale means nothing for a vector; nothing is written into the project.
- **Reference-editor inspector controls** for image and SVG `fit`, and for
  reordering the effect stack, where order is part of what the stack means. The
  font fields gained a suggestion list of the families the server reports, with
  free text still accepted so a document naming a family this machine lacks
  stays editable. An uploaded image or SVG now arrives at its own recorded
  dimensions, scaled down to fit the canvas, instead of always 300×200.

### Changed

- The reference editor's export dialog no longer carries its bare SVG download
  link. The link could not carry an access token, so it failed on any server
  started with one, and the new format choice is the working version of the
  same affordance.
- CI's `ui` job now runs `npm run check`, which typechecks, builds and runs the
  interface's unit tests and browser journeys in one step. Those tests existed
  but had never been invoked in CI. The check that the committed build output
  is the build output still runs after it, unchanged.

### Fixed

- **An operation carrying a property it does not define used to succeed.**
  `{"op":"update","id":"layer_…","letterSpacing":4}` returned `200 OK`, bumped
  the document version, reported the layer as changed, and journalled an update
  carrying no properties at all — a false success that told a client its edit
  had landed when nothing had happened. `create` behaved the same way. Both now
  return `422` with code `operationRefused`, naming the property; the document
  version does not move and no journal entry is written. The known keys are
  derived from the same definitions the published operation schema is generated
  from, and the `create` check uses the payload's own `type`, so a text
  property on an image create is refused as precisely as a misspelt one. Three
  spellings that predate 0.6.0 — `font_family`, `font_size` and `line_height`
  on a text `create` — are still accepted, so journals written before then
  still replay.

  This affects only a newer client talking to this server. It is a refusal of
  what is sent, never of what is stored: no document, journal or existing
  client behaviour changes meaning. **MCP is unaffected** — every MCP tool
  builds a typed operation in Rust, so a property the operation does not define
  could never reach the operation layer from there.

### Compatibility and safety

- `schemaVersion` stays **1**.
- The existing `Operation` union is unchanged, and no operation changed shape.
  `set` and all four new MCP tools compile to variants that already existed.
  `schema/document.schema.json`, `schema/operation.schema.json` and both
  generated TypeScript declaration files are unchanged.
- **A document written by 1.2.x is unchanged by this release**, and every 1.x
  build — back to 1.0.0 — reads a document produced with this release's
  capabilities exactly as it read one before it. No document field was added
  and none changed shape.
- `warnings` is a new field on an export response, not on a document, so it is
  additive for any client that ignores unknown response fields.
- The published operation schema does not state whether extra keys are allowed
  on `create` and `update`. The refusal lives in the operation layer, so a
  client author should read this behaviour rather than the schema's silence.
- Export warnings are not displayed in the reference editor in this release.
  They are reported by the CLI, the HTTP API and the MCP server.
- `svgAssetTextWithoutFont` makes a silent failure loud; it does not fix it. An
  imported SVG asset drawing text in a family the loaded fonts do not provide
  still renders that text as nothing. The check reads `font-family` attributes
  only — not a `style="…"` attribute and not a `<style>` block.
- Every renderer gate golden is unmoved: this release adds no paint path.
- Every existing CLI flag and subcommand, HTTP route and MCP tool still works.
  `--out`, `--file` and `assemblash style` are all still accepted.

## [1.2.1] — 2026-09-04

A bugfix release on 1.2.0. Five defects found by auditing the released build
against what it claims to do, four of them cases where something was quietly
discarded or quietly duplicated rather than reported. Nothing new was added,
and this is the 1.2 release to install.

### Fixed

- **A font that names its family in more than one language arrived as more
  than one family.** `assemblash font add` wrote one index record per
  name-table language record, so a font naming itself in English and Japanese
  filled `font list` with families nobody had installed. One file's face is now
  one record, under the name the English record gives, or the first record when
  there is none.
- **The same font bytes under a different filename were added twice.** A stored
  record compared equal only when its `source` and `license` matched too, so
  re-adding a renamed copy — or the same file again with `--license` filled in
  — appended a second row describing a file already in the store. Records are
  now matched on what they identify: family, style, weight, file, hash and face
  index. The first import's source and licence are kept.
- **SVG import destroyed the accessibility metadata an author had written.**
  `role`, `aria-label`, `aria-labelledby` and `aria-describedby` were not on
  the import allowlist and were stripped without appearing in the removal
  report. They are now kept. None of them references anything outside the
  document, so nothing about the import threat model changes.
- **`prune_unused_assets` treated an `svg` layer's asset as an orphan** and
  would have deleted a file the document was still drawing. It now counts every
  layer kind that names an asset, and does so exhaustively, so a layer kind
  added later cannot be forgotten here silently.
- **The published schema described `blendMode` wrongly.** Its description still
  read "Reserved (v0.5): only `normal` is rendered today", fourteen releases
  after fourteen modes started rendering, and that sentence was in
  `schema/document.schema.json` and `schema/document.d.ts` as well as the Rust.
  It now says what the renderer does, including why `color-dodge` and
  `color-burn` are deliberately absent and what happens to a mode this build
  does not draw.

### Changed

- Removed `drawInspectorLegacy` from the reference interface. It was superseded
  and called from nowhere; the committed bundle is smaller by its size.
- `crates/assemblash-renderer/tests/fonts/TwoFamilyNames-Subset.ttf`, a Noto
  Sans subset carrying two Unicode family-name records, is committed as a test
  fixture for the first of the font-store fixes. Like the other fixtures there
  it is under the SIL Open Font License 1.1; it is renamed rather than keeping
  the original family name, because it is a modified version. `subset.py`
  rebuilds it from the committed Latin subset.

### Compatibility and safety

- `schemaVersion` stays **1**.
- The existing `Operation` union is unchanged, and no operation changed shape.
- No CLI flag or subcommand, HTTP route, MCP tool or interface control was
  added, changed or removed.
- **A document written by 1.2.0 is unchanged by this release**: it loads,
  saves, renders and exports exactly as it did, byte for byte. The only change
  to a published artefact is a corrected description string in the generated
  schema and TypeScript declarations, which no document depends on.
- Every renderer gate golden is unmoved. No dependency was bumped.
- Documents whose SVG assets were imported by an earlier build are unaffected;
  the accessibility fix applies to imports made from now on, and re-importing
  the original file recovers what an earlier import dropped.

## [1.2.0] — 2026-08-30

Assemblash is easier to recognize, understand, and use without changing the
stable document or operation contracts. This release integrates the finished
identity, tightens the editor's everyday interaction details, and turns the
repository into a complete public entry point with a real editable example.

### Added

- The finished Assemblash mark in the reference editor and public repository,
  using the same compact layered identity at application and documentation
  sizes.
- A neutral launch-card example under `examples/launch-card`, stored as an
  ordinary structured project with sanitized SVG assets and operation history.
  Its README image is exported by Assemblash itself and can be reproduced with
  the manifest-pinned Noto Sans font.
- A public `skills/assemblash/SKILL.md` for agents working with Assemblash
  documents or integrations. Tool-local `.agents/` installations remain
  ignored and are rejected by repository hygiene checks if committed.
- Direct README paths for questions, reproducible bug reports, feature ideas,
  deployment guidance, schemas, and the editable example project.

### Changed

- Rewrote the README around the released product: a short explanation, real
  quick start, six-target compatibility table, interface choices, architecture,
  safety model, stability promise, current limits, and contribution workflow.
- Simplified the editor's zoom controls, improved contrast and scrollbar
  treatment, and made an empty Layers panel explain how to create the first
  layer instead of presenting an unexplained blank state.
- Aligned the private UI package metadata, security policy, issue form, agent
  guidance, and release packaging with the product release. Release archives
  now carry the public image assets used by their README.
- Expanded ignore and CI hygiene rules so local AI workspaces, credentials,
  private downstream content, build output, and sync artifacts stay outside the
  public repository and Docker build context.

### Compatibility and safety

- `schemaVersion` stays **1**.
- The existing `Operation` union is unchanged.
- Existing 1.0 and 1.1 documents and clients require no migration.
- The example was created through the validated CLI and re-exported
  byte-identically from its committed document, assets, history, and pinned
  font bytes.

## [1.1.0] — 2026-08-27

The reference interface is now a practical canvas-first editor while the
stable document schema and operation API remain unchanged. Existing 1.0
documents and clients continue to work without migration.

### Added

- A unified editor shell with one Add panel, direct on-canvas text editing, a
  contextual toolbar, and one docked Properties/Layers/History panel.
- Heading, subheading, and body presets; image and SVG drop/upload flows;
  synchronized canvas/layer selection; inline layer rename, visibility, lock,
  grouping, reordering, and protected/read-only states.
- Separate horizontal and vertical canvas centring, nine canvas anchors, six
  selection alignments, distribution, ordering, and numeric transform fields.
- A shared accessible context menu for canvas and layer rows, standard
  clipboard/grouping/nudge shortcuts, multi-selection handles, marquee and
  additive selection, smart guides, zoom, fit, 100%, and responsive panels.
- `POST /api/projects/{id}/operation-batches` for atomic UI commands. Existing
  operations are validated and journalled as one transaction; the
  project-local `insertLayerTree` clipboard macro expands into ordinary
  operations with fresh IDs and validated asset references.
- `GET /api/projects/{id}/text-layout` and pinned-font text measurement so a
  resized text box wraps and grows to its content instead of stretching glyphs.
- Explicit PID-matched stale-lock recovery at
  `POST /api/projects/{id}/recover-lock`.
- Offline browser journeys for the compiled editor plus focused geometry,
  export, API, batch, wrapping, and lock-recovery tests.

### Changed

- Dragging, resizing, and rotating update locally while the pointer moves and
  commit one operation batch when interaction ends. Interactive previews render
  only the pixels needed at the displayed scale; final export stays full-size
  and deterministic.
- Rotated selection boxes, resize handles, snapping, alignment, and
  multi-selection bounds use visible geometry. A rotated resize follows the
  layer's local axes and keeps the opposite anchor fixed.
- Export has an explicit workflow with named output sizes while retaining
  original-size PNG and SVG output from the Rust renderer.
- Development builds use light optimization so local raster previews respond
  quickly without disabling debug assertions.

### Fixed

- Text overflow, stretched text during resize, delayed drag feedback, editing
  overlays that did not rotate, and selection boxes that did not follow their
  layers.
- Duplicate editing/creation surfaces, overlapping panels, inaccessible
  arrangement actions, inert sidebar modes, and mobile panel overflow.
- Project-open failures caused by stale process locks. Recovery removes only
  the exact claim the user was shown and never steals a changed or live lock.
- A missing `geometry.js` server allowlist entry that prevented the editor
  module—and therefore both sidebars—from initializing in the real binary.

### Compatibility and safety

- `schemaVersion` stays **1**.
- The existing `Operation` union is unchanged.
- Existing single-operation endpoints and clients remain supported.
- Batch commands preserve expected-version checks, protected/read-only layer
  rules, atomic rollback, deterministic replay, and one-step undo/redo.

## [1.0.0] — 2026-08-06

**Assemblash is 1.0.** Not because it is finished, but because what you build
against will not move under you.

`1.0.0` promises exactly two things:

- **The document schema is stable.** `schemaVersion` has been 1 since v0.1.0
  and has never needed a migration. Fields have only ever been added, with
  defaults, and unknown keys survive a load-and-save cycle — which is
  property-tested, not merely intended.
- **The operation API is stable.** The operation set has grown; no existing
  operation has changed shape.

**Breaking either now requires a MAJOR release, with a migration.**

It is not a claim of feature completeness. What exists is listed in
`README.md`; what does not is said there too.

### What 1.0 contains

Everything released through v0.17.0, unchanged: the document model and its
thirteen layer operations, layout operations, an append-only journal with undo
and redo across restarts, protected and read-only layers, file locking and
expected-version conflict checks, a hash-pinned font store with twelve OFL
families, deterministic SVG and PNG rendering, fourteen blend modes, a
non-destructive effect stack with seeded grain, presets, templates that can be
authored as well as filled, a workspace that stays usable at two hundred
projects, a local HTTP API, an MCP server with read and write tools, a
reference web interface, and binaries for six targets plus a `scratch`
container.

### The three limits, stated plainly

- **Fourteen blend modes, not sixteen.** `color-dodge` and `color-burn`
  rasterize correctly but do not produce bit-identical bytes on every target.
  Reproducibility is what the rest of the engine rests on — including the
  content hashes a variants batch is checked by — so both are refused with a
  typed error rather than drawn. Revisit if the upstream renderer changes.
- **AI adapters (PRD use case D) are out of scope by design.** No adapter
  ships and the core never requires an AI provider. Adapters are the post-1.0
  extension point, not a missing feature.
- **Authentication is one shared token; identity belongs in front of it.** A
  non-loopback bind refuses to start without a token, which is compared in
  constant time, never logged, and never put in a URL. There are no users, no
  roles, and no revocation beyond rotating it. For OIDC or SSO, put a reverse
  proxy in front — the token authenticates, it does not encrypt.

### Verified for this release

All fourteen MVP acceptance criteria (PRD §12) and primary use cases A, B, C,
and E (PRD §6) are demonstrated by real execution against released artifacts,
not by argument. Every release from v0.1.0 was tested on all six targets in CI
before it was tagged, and every one was verified afterwards by downloading the
binary and running it. The `scratch` container builds and runs.

## [0.17.0] — 2026-08-06

Templates can be authored, not just filled. Closes the last functional caveat
in the evidence file.

No document-model change: `slots` already existed. `schemaVersion` stays **1**,
and three new operations are additive to the operation enum, exactly as the
three preset operations were in 0.15.0.

### Added

- **`defineSlot`, `updateSlot`, `removeSlot`** as ordinary operations —
  journalled, undoable, dry-runnable, and version-checked, because that is what
  every operation gets. Before this, `slots` had no operation that set it, so
  authoring a template meant editing `document.json`: the only workflow in the
  product with no journal, no undo, and no audit trail.
- **A slot may not be aimed at protected or read-only chrome**, refused at
  definition time. Filling one was already impossible — a fill is an `Update` —
  but *offering* it was not, and an opening that always refuses when filled is
  worse than no opening, because it looks like a promise.
- The same checks refuse a name already taken, an empty name, a layer that is
  not in the document, and a kind that does not match the layer it names.
  `updateSlot` faces every one of them, so an update cannot produce a slot a
  definition would have refused.
- `assemblash slot define|update|remove`, the same three operations over HTTP
  and MCP, and an inspector affordance that offers the selected layer as a slot
  and lists and removes the document's slots.
- The journal now names the slot and preset operations rather than printing
  them as a generic `operation`.

### Changed

- **Deleting a layer a slot offers is refused**, naming the slots in the way.
  A dangling slot makes the document invalid, so doing nothing was never an
  option; cascading would let an agent delete a layer and silently break a
  contract other callers are filling, with no room in the `removed` outcome to
  say it had. The fix is one `removeSlot`, and the error says which.

### Verified

- A template authored, filled, and undone **without a single hand edit**: the
  slot definition undoes byte for byte, and redo puts it back.
- Every refusal, through the binary: protected chrome, read-only chrome, a
  missing layer, a kind mismatch, a duplicate name, and deleting a slot's
  layer — including when the layer is a child of the group being deleted.
- A refused definition leaves the document byte-identical.
- The scale test now stops the first server before restarting one over the
  same workspace, and compares the **thumbnail bytes** across the rebuild as
  well as the list and the search. Checking only the list and the search left a
  hole: a rebuilt cache could have answered those correctly and still produced
  a different picture. Found by running the v0.16.0 exit test by hand against
  the released artifact.

## [0.16.0] — 2026-08-06

A workspace holding two hundred projects stays usable, and the bundled font
manifest covers more than the Notos.

No document-model change. `index.db` has its own schema version, and drift
there is a rebuild rather than a migration — which is the whole point of a
cache.

### Added

- **`index.db`, a cache and never a source of truth.** Delete it and nothing
  is lost: it rebuilds by scanning `projects/`. Corruption, or a schema this
  build does not recognise, is not an error anybody sees — it is a reason to
  throw the file away and build it again. Absent entirely, every route falls
  back to a directory scan and the product behaves exactly as before.
- **Search, recents, and thumbnails in the project browser.** Searching
  happens in the engine against the cache, so a large workspace is never sent
  to the page for the page to look through. Thumbnails are rendered on demand
  and cached **against the document version they were made from**, so a stale
  thumbnail is impossible rather than merely unlikely.
- `GET /api/projects?query=&limit=`, `GET /api/projects/recent`, and
  `GET /api/projects/{id}/thumbnail.png`.
- **Seven more families in the bundled font manifest** — Inter, Roboto, Open
  Sans, Montserrat, Playfair Display, Lora, and JetBrains Mono — hash-pinned
  at the commit the manifest already names, exactly like the Notos. Twelve
  families in total, all OFL.

### Verified

- **Two hundred projects**, over a real socket: listed, searched by id and by
  name, and thumbnailed, with the second request for a thumbnail served from
  the cache byte for byte.
- **Deleting `index.db` changes nothing** — the same list, the same search
  results, and the same thumbnail bytes, both from the running server and from
  one restarted over the rebuilt cache. If that ever stops being true, the
  cache has become a second copy of the truth and has to come back out.
- A corrupt file and a file from an unknown schema are both rebuilt rather
  than reported.
- A project written behind the server's back is still found, because the cache
  is refreshed when a listing is asked for rather than trusted.
- Every new font family was downloaded from the pinned commit, hashed, and
  checked for the family name a document has to spell.
- **The container still builds from `scratch` and still runs**: SQLite is
  compiled in and links statically against musl. The image grew from 7 MB to
  8.65 MB, which is the honest price of the cache; `README.md` now says 9 MB.

## [0.15.0] — 2026-08-06

Presets: named style bundles, defined, applied, and undone like anything else.

Document `schemaVersion`: **1 (unchanged)**. `presets` is additive with a
default, like `slots` and `effects` before it.

### Added

- **Presets live in the document.** A project directory stays portable, and
  the same document must not render differently depending on what else is
  installed next to it — the exact failure the font store exists to prevent.
  The cost, stated plainly: sharing a preset between projects means copying it.
- **A preset is the properties of an update**: font family, size, colour,
  alignment, line height, opacity, blend mode, effect stack. Applying one
  builds that same `UpdateLayer` and hands it to the operation layer, which is
  what makes "a preset renders identically to the same properties set by hand"
  true by construction rather than by hope. Deliberately no transform: a style
  is not a position, and a preset that moved layers would be a template.
- Three operations — `definePreset`, `deletePreset`, `applyPreset` — all
  journalled, undoable, and dry-runnable. Applying to a protected layer is
  refused by the check that already guards every other mutation.
- `assemblash preset define|list|delete|apply`, `GET
  /api/projects/{id}/presets` alongside the operation endpoint,
  `list_presets`/`define_preset`/`delete_preset`/`apply_preset` over MCP, and
  a preset list in the interface's inspector with a "save style as preset"
  control.

### Verified

- **A preset applied is pixel-identical to the same properties set by hand** —
  compared as decoded pixels, both in the renderer's tests and through the
  binary on two identically built projects.
- Define, apply, undo, redo: the document comes back byte for byte at every
  step, and defining a preset does not change any picture.
- **Deleting a preset changes no picture**: applying one sets properties, it
  does not create a link.
- A preset that sets nothing, or that names a blend mode or effect this build
  cannot draw, is refused when it is defined rather than when it is finally
  applied.
- Applying an unknown preset says what the document does have.

## [0.14.0] — 2026-08-06

A non-destructive effect stack, and the rest of the CSS blend modes. Every
mode and effect named here was checked against the pixels it produces before
it was claimed.

Document `schemaVersion`: **1 (unchanged)**. Both changes are additive —
`blendMode` gains enum values and `effects`, reserved since schema version 1,
gains a shape. A document written by 0.13.0 loads here unchanged, and one
written here loads there with its effects preserved verbatim.

### Added

- **Effects, per layer, never baked**: `brightness`, `contrast`,
  `saturation`, `blur`, and `grain`, applied in the order they are listed. The
  document keeps the numbers and the pixels are derived from them every
  render, so an effect is as reversible as any other property.
- **Grain is seeded** — the seed lives in the document, not in the run, so the
  same document produces the same noise on every machine and in every render.
  A renderer that promises byte-identical output cannot have noise any other
  way.
- **The remaining reproducible blend modes**: overlay, darken, lighten,
  hard-light, soft-light, difference, exclusion, hue, saturation, color, and
  luminosity, joining normal, multiply, and screen — fourteen in all.
- `assemblash style` sets a layer's blend mode and effect stack;
  `assemblash styles` lists what this build actually renders. The same fields
  are on `update_layer` over MCP and on the operation endpoint over HTTP, and
  the interface's inspector has a blend picker and effect rows.

### Changed

- **A blend mode this build does not render is now refused rather than drawn
  as `normal`.** Before 0.14.0 an unrecognised mode was quietly composited
  normally; a picture that silently ignores what it was told to do is worse
  than no picture. The document still keeps the value — that round trip is
  unchanged — and setting one through an operation is refused up front, so it
  cannot get into a document through this build at all. The same rule applies
  to an effect type this build does not know.

### Not shipped, and why

- **`color-dodge` and `color-burn` are refused, not rendered.** They
  rasterize, and they look right. They are not *bit-identical across targets*:
  with the same document and the same fonts, the x86_64 macOS runner produced
  different bytes from the other five. Both are built on a division that
  saturates near zero, which is precisely where a machine's dispatch can
  change the arithmetic. NFR-1 — same document, same fonts, same pixels on
  every target — is what the rest of this engine rests on, including the
  content hashes a variants batch is checked by, so a mode that quietly breaks
  it on one machine is worse than a mode that says no. Both still round-trip
  through a document untouched, and both refuse with the same typed error as a
  mode from a future build. This was found by CI, not reasoned about: the
  golden set is now one document per mode so a disagreement names the mode.

### Verified

- **Every one of the fourteen blend modes composites**, checked against the
  actual pixels of a two-square overlap rather than against the markup.
- **Each effect does what its name says**, in sRGB: brightness 1.5 takes
  (64, 128, 192) to (96, 192, 255), contrast 0 is flat mid grey, saturation 0
  is grey. **Every effect's neutral value changes nothing**, so turning one
  down to zero is the same as not having it.
- **Order matters and is respected**: brightening then desaturating is a
  different picture from desaturating then brightening.
- **Grain is repeatable and seed-dependent**, lightens as well as darkens, and
  cannot paint outside the layer it grains.
- **Setting a stack is one journalled update, and undo restores both the
  document and the render byte for byte** — run through the binary.
- Styling a protected layer is refused by the same check that refuses every
  other mutation, because it is an ordinary `update`.
- **Cross-target determinism**: a golden document per rendered mode, plus one
  covering every effect, are in the gate — so CI compares hashes on Windows,
  Linux, and macOS across x86_64 and ARM64, and every mode this release claims
  has been shown to produce identical bytes on all six.
- **No existing golden moved.** The additions to `goldens.json` are additions
  only: nothing about how existing documents render changed.

## [0.13.0] — 2026-08-06

Templates in the interface: the one thing 0.12.0 shipped that the page could
not do. Filling a template and rendering a batch of variants are now available
everywhere — command line, HTTP, MCP, and the browser.

Document `schemaVersion`: **1 (unchanged)**. Nothing in the document model
changed; `slots` shipped in 0.12.0.

### Added

- **A template panel in the reference interface**, shown only for a project
  that declares slots. The form is generated from the slot definitions the
  engine reports: text slots get a text field, colour slots a colour picker,
  and image slots a list of the project's own assets plus an import button.
  Required slots are marked and a slot's description is its help text.
- **Preview and batch from the page.** Preview renders one filled result;
  the batch renders many, from rows built in the form or from a values file —
  the same JSON file `assemblash variants --values` takes, so a batch that
  works at the command line works in the page.
- **A gallery** of the produced PNGs, each with its size, byte count, content
  hash, and a download link.
- **`GET /api/projects/{id}/exports/{file}.png`** — reads back a PNG the
  engine wrote into a project's `exports/`. The caller supplies a file name,
  never a path: the stem goes through the same check that named it, so the
  only files reachable are ones this engine wrote, in the one directory it
  writes them to.

### Verified

- **The command line and the HTTP API render identical variants**, hash for
  hash, in an automated test that runs both as real processes: `assemblash
  variants` and `assemblash serve` on the same project, fonts, and values.
- **In a real browser against the released artifact**: a template chosen from
  the project list, slots filled, a batch rendered, and the gallery's hashes
  compared with what `assemblash variants` printed for the same values — the
  same hashes, variant for variant.
- What the gallery shows is what the batch made: the bytes served for each
  variant hash to the value the batch reported, not to a re-render that
  merely resembles it.
- A required slot left empty is refused in the engine's own words, and the
  panel is hidden entirely for a project that is not a template.

## [0.12.0] — 2026-08-05

Templates with named slots — PRD use case C, one of the product's primary use
cases — and the interface essentials 0.9.0 cut.

Document `schemaVersion`: **1 (unchanged)**. `slots` is additive with a
default, exactly like `blendMode`, `effects`, and `runs` before it: a document
written by 0.11.0 loads here unchanged, and one written here loads there with
its slots preserved verbatim. Bumping the version would have broken every
existing reader in exchange for a migration with nothing to do.

### Added

- **Templates.** A document may name some of its own layers as slots —
  `headline`, `logo` — so a script or an agent supplies content without
  knowing layer ids, and **without being able to touch anything that was not
  offered**.
- **Filling is ordinary operations.** A slot fill is an `Update` handed to the
  same `Session::apply` everything else uses, which is why a slot pointing at
  a protected layer is refused: not by a check templates remembered to make,
  but by the one every route to a protected layer already passes through.
- **`render_variants`**: one template, N sets of values, N PNGs into the
  project's `exports/`, each reported with its content hash and traceable to
  the template's id and version. The template is never modified — variants are
  filled on a copy — so a batch of fifty leaves the project as it found it.
- Exposed on every surface: `assemblash slots` and `assemblash variants` on the
  command line, `GET /api/projects/{id}/slots` and
  `POST /api/projects/{id}/variants` over HTTP, and `list_slots`,
  `fill_template`, and `render_variants` over MCP.
- **`UpdateLayer` can change an image layer's asset.** Image slots need it, and
  "swap the picture in this layer" was an obvious operation the engine did not
  have. The asset must already be in the document.
- **Interface essentials**: image upload from the page, keyboard shortcuts
  (arrows nudge, shift-arrows nudge by ten, Delete removes, Ctrl/Cmd+Z undo and
  redo), and selection handles for layers **inside groups**.

### Verified

- **The exit test, over MCP against the released binary**: one template, four
  value sets, four different and correct exports; the same values render
  byte-identical bytes on a second run; the template's own file is untouched.
- **The protected chrome is pixel-identical in every variant**, compared row by
  row rather than by whole-file hash — which could not tell "the chrome
  survived" from "nothing changed at all".
- A slot aimed at a protected layer is refused, and nothing is written.
- A value for a slot that does not exist is refused rather than ignored: a
  typo must not produce a variant that looks finished and is missing the
  change you meant.

### Notes

- Slots are `text`, `image`, or `color`. Positions, sizes, and fonts are not
  fillable: a template that let a caller move things is a document, and there
  is already an API for that.
- Handles for a layer inside a **rotated** group are still not drawn. This
  build composes translations, and a handle a few degrees out of place is
  worse than no handle.
- Template filling from the interface did not make this release. It is
  available on the command line, over HTTP, and over MCP.

## [0.11.0] — 2026-08-05

Self-hosting works. PRD §16.14 — the last open product decision — is resolved
as **access token plus explicit bind**, and this is it built.

Document `schemaVersion`: **1** (unchanged).

### Added

- **`--bind <address>`**, and a `bind` key in the workspace configuration. The
  default is `127.0.0.1` and needs no token and no setup: anyone who can reach
  that socket is already on the machine, where the projects are ordinary
  readable files.
- **A non-loopback bind refuses to start without an access token.** Not a
  warning — a refusal, because a server that bound a network and carried on
  serving would publish the workspace to it, and the flag that did so would
  not have looked like it was going to. The error says exactly what to run.
- **`assemblash token show | rotate | clear`.** The token lives in the
  workspace configuration and nowhere else; there is deliberately no `--token`
  argument anywhere, because a secret on a command line is a secret in shell
  history and in every process listing on the machine.
- **`Authorization: Bearer` for the API**, and a **one-time browser login** for
  the interface: paste the token once, it is kept in that tab, and every
  request carries it as a header. Even the canvas image is fetched rather than
  pointed at, so the token never reaches a URL.
- **The Docker image is genuinely servable.** It binds `0.0.0.0` so a published
  port reaches it — which means it requires a token, which is the safety
  property rather than an obstacle. `compose.yaml` publishes on loopback by
  default.
- **`DEPLOYMENT.md`**: how to get a token, what it protects, and reverse-proxy
  configurations for Caddy, Traefik, and nginx — with the point stated plainly
  that the token authenticates and does not encrypt.

### Notes

- Comparison is constant time; a rejected token is never echoed back, never
  logged, and never placed in a URL.
- The interface's own files are behind the token too. A page that loaded and
  then failed every call would be a worse way to learn a token is needed than
  not loading at all. The login page is the one exception, because it is how a
  token gets into the browser.
- Port fallback (trying port 0 when the configured port is taken) applies to
  loopback only. A server meant to be reachable at a known address should say
  it could not start rather than move quietly to another port.
- There are no accounts and no built-in OIDC. Identity belongs in the reverse
  proxy, which is where TLS belongs too.

## [0.10.1] — 2026-08-05

Two findings from an independent verification of the 0.10.0 release. Both are
things that made a correct system feel broken.

### Fixed

- **`assemblash mcp --project <dir>` left its lock file behind.** The sessions
  it opened lived in a `static`, and a static is never dropped — so the lock
  outlived the process and the project could not be reopened until someone ran
  `assemblash unlock`. That is a puzzle to hand a person whose agent simply
  closed a pipe. The registry is now owned by the server and released
  explicitly when the client goes away, rather than as a side effect of
  ownership working out. (`--workspace` mode was never affected; both are now
  covered by a regression test that spawns the real binary.)
- **`add-text` accepts `--font-store`** and checks the family against it,
  naming what *is* installed when it does not match. Naming a font the store
  does not have used to succeed and then fail at export several commands
  later, looking like a rendering problem rather than a typo. The flag is
  optional and reads `ASSEMBLASH_FONT_STORE`; without it nothing changes.

## [0.10.0] — 2026-08-05

Packaging, and the promise that someone who has never opened a terminal can
start this and stop it. The last milestone of the v0.x ladder.

Document `schemaVersion`: **1** (unchanged).

### Added

- **macOS in CI**, x86_64 and arm64. The macOS workspace path had been a
  unit-tested branch since 0.6.0 and the renderer gate had never run there;
  both execute now. **The gate's committed hashes match on macOS**, so the
  same document plus the same font files produce the same pixels on three
  operating systems and two architectures.
- **Release binaries for all six targets.**
- **Friendly mode.** Launching the binary with no arguments at all — which is
  what a double-click does — creates the workspace if it is not there, serves,
  falls back to a port the OS picks if the configured one is taken, opens a
  browser, and prints the URL for anyone who wants it.
- **Stop without a terminal.** A shutdown button in the interface, and the
  endpoint behind it, with a graceful stop that finishes in-flight requests
  and releases every project lock. Offered only by a server started for a
  person: a plain `serve`, a service manager, or a container refuses, because
  it owns its own lifetime.
- **Single-instance detection.** A second launch finds the server already
  running and opens its URL instead of starting a rival on another port. A
  claim left behind by a crashed process is checked before it is believed.
- **Docker**, from `scratch`: a 7 MB image with one statically linked binary,
  no shell and no libc.
- **`DEPENDENCIES.md`** — the inventory §18 asks for, generated from
  `cargo metadata` and drift-tested, so a dependency cannot be added without
  appearing in it.
- The end-to-end smoke test PRD §17 specifies, as one test on every CI target:
  create, add text and image layers, save, reload, preview, **one MCP mutation
  through a real protocol conversation with a real child process**, undo, and
  export.

### Fixed

- **Undo was broken for any project with an imported image.** Importing an
  asset changes the document but is not an operation, so history never saw it
  — and undo, which replays operations onto the nearest snapshot, replayed the
  image layer onto a snapshot with no such asset and failed with a dangling
  reference. Present since 0.3.0; found by the §17 smoke test on its first
  run.

### Verified

- **PRD §17's smoke test is green on all six targets.**
- **A non-technical user starts and stops it without a terminal**: the
  released binary launched by double-click created its workspace, served, and
  opened a browser; the interface was used; and the Stop button ended the
  process. A second launch opened the running server rather than starting a
  rival.
- The whole pipeline runs inside the scratch container: create, add text,
  install a font over the network, export a PNG.

### Notes

- **The Docker image's HTTP server is reachable only on the container's own
  loopback**, because the server binds `127.0.0.1` and PRD §16.14 — whether to
  expose it more widely, and what authentication that needs — is still open.
  `--network host` works on Linux; the CLI and MCP surfaces are unaffected.
  This is the one thing in the image that a decision, not code, is blocking.
- On Windows a double-click briefly shows a console window: the binary is a
  console-subsystem executable, and changing that would hide the output the
  command-line surface needs. Said here rather than left to be discovered.

## [0.9.0] — 2026-08-05

The reference interface, served by the binary. And the last way undo could
lose work, closed.

Document `schemaVersion`: **1** (unchanged).

### Added

- **A reference web interface**, embedded in the binary and served at `/` by
  `assemblash serve`: project browser, canvas, layer tree, inspector, insert
  text, drag to move and resize, group and delete, undo and redo, history, and
  export. Written in TypeScript against the declarations generated from the
  Rust types.
- **No canvas library and no second renderer** (PRD §16.3). The canvas is the
  engine's own render, shown as an image, with plain DOM elements over it for
  selection and handles.
- Layers marked `protected`, `readOnly`, or `locked` are shown as such and
  their inputs are disabled, with the reason on hover. The engine refuses them
  either way; saying so is what the interface owes a person.
- `GET /api/projects/{id}/preview.svg` — the same render one step before
  rasterization — and `POST /api/projects/{id}/export`, which writes a PNG
  into the project's own `exports/` directory.
- `assemblash serve --ui-dir` serves the interface from a directory, for
  working on it without rebuilding the binary.
- `tsc` and the interface build now run in CI, and fail if the committed
  `ui/dist` is not what the build produces — closing the drift-test-only debt
  0.6.0 recorded.

### Fixed

- **Undo could destroy a hand edit.** Undo rebuilds from a snapshot, and a
  document edited outside the journal was a state no snapshot had seen, so the
  first undo after a hand edit silently restored the document from before it.
  Opening a project for writing now records a diverged document before
  anything else happens, so undo returns to what the user last saw. Hand
  editing is supported (FR-9) — and it is the only way `protected` and
  `readOnly` get set at all.
- **The generated TypeScript dropped the fields a tagged union sits beside.**
  `Layer` is a union of payloads *plus* the properties every layer has; the
  emitter kept only the union, so a client typed against it would not know a
  layer had an `id` or a `transform`. Found by the interface being the first
  thing to actually compile against those types.
- The MCP server's instructions had lost their line breaks in 0.8.0 and read
  as one run-on paragraph with stray spacing.

### Verified

- **MVP criterion 12 — the interface opens, edits, and exports the same
  document format used by the API.** Driven in a real browser against the
  released binary: it opened a project the CLI and the API had written, added
  a layer, changed its text, moved it, exported a PNG, and undid a change —
  and the MCP server then read exactly the same document back.
- **What the canvas shows is what the export contains**, byte for byte,
  because they are the same render. Asserted in CI, not argued.
- The interface serves only the files this build carries: a path is never
  taken from a request.
- A hand edit survives a later undo; `open_read_only` still never writes.

### Notes

- The canvas shows the *rasterized* render rather than the SVG, and that is
  the decision working rather than a departure from it: a browser handed the
  SVG would re-render it with its own fonts instead of the pinned files in the
  store, so the preview would differ from the export exactly where this
  project cares most.
- `ui/dist` is committed. The binary embeds it, so `cargo build` and
  `cargo install --git` must work with no Node involved; CI is what keeps the
  committed copy honest.
- Handles are drawn for top-level layers. A layer inside a group is positioned
  relative to it, and guessing at a transform chain the drag would then have
  to invert is worse than not offering it.

## [0.8.0] — 2026-08-05

MCP writes. An agent can now change a document — reversibly, with a version
check, and never through a protected layer.

Document `schemaVersion`: **1** (unchanged).

### Added

- **Twenty mutating MCP tools**, named rather than one generic
  `apply_operation`: `add_text_layer`, `add_image_layer`, `update_layer`,
  `move_layer`, `resize_layer`, `rotate_layer`, `reorder_layer`,
  `group_layers`, `ungroup_layer`, `duplicate_layer`, `delete_layer`,
  `set_layer_visible`, `set_layer_locked`, `rename_layer`, `align_layers`,
  `center_on_canvas`, `distribute_layers`, `snap_layer`, `undo`, `redo`, and
  `export_document`.
- Every one carries all four safeguards FR-13 asks for — `dryRun`,
  `expectedVersion`, protected-layer checks, and a transaction id in the
  result — implemented once, in one function every tool goes through.
- `open_project` selects the project later calls act on, so a conversation
  does not repeat its name. Every tool still takes an explicit `project`,
  which wins.
- `export_document` writes a PNG into the project's `exports/` directory and
  reports the path.
- Server instructions now describe the version check, the dry run, and which
  layers refuse changes.

### Fixed

- **Ungrouping a group could modify a protected layer inside it.** Ungrouping
  rebases every child's transform, which is a change to each child, but only
  the group itself was checked. Deleting such a group was already refused;
  dissolving it was not. Found by the protected-layer exit test trying every
  mutating tool against a protected layer.
- **A project assembled by hand could not be undone.** A directory with a
  `document.json` and no history has no snapshot to rebuild from, so its very
  first undo failed. The first mutation now establishes the base from the
  state before it — which is exactly what undoing it must return to.
- `get_layer` took `layer_id` while every other tool took `layerId`. It now
  takes `layerId`, and still accepts the old spelling.

### Verified

- **MVP criterion 10 — a local MCP client applies a reversible layer
  operation.** A real client, driving the actual binary over a real stdio
  pipe: dry run changes nothing, the real call returns a transaction id, a
  stale `expectedVersion` is refused, and **undo restores `document.json` byte
  for byte**. Redo brings it back.
- **MVP criterion 11 — protected and locked layers cannot be modified through
  normal agent tools.** Seventeen mutating calls aimed at a protected layer,
  every one refused with `operationRefused` and the document byte-identical
  afterwards; the same for a locked layer. The same tools succeed on an
  ordinary layer, so the refusals are about the flags and not about the calls.
- Duplicating a protected layer is *allowed* — it does not touch the original
  — and the copy is protected too, so it cannot be used to obtain an editable
  clone.
- No tool can set or clear `protected`, and there is no generic
  `apply_operation` escape hatch. Both are asserted, not assumed.
- An export name that is really a path is refused.

### Notes

- There is no tool that imports a file from a path: that is the unrestricted
  filesystem access FR-13 rules out. `add_image_layer` references an asset
  already in the document, and assets arrive through the CLI or the HTTP API.
- The MCP actor is always recorded as an agent. A transport that could claim
  to be a human would make the audit trail a fiction.

## [0.7.0] — 2026-08-05

The MCP server, read-only. The first release an agent can point at a canvas.

Document `schemaVersion`: **1** (unchanged).

### Added

- **`assemblash mcp`**: a Model Context Protocol server over stdio, built on
  the official Rust SDK. It is the third transport over the one operation
  layer, after the command line and the HTTP API, and it shares the HTTP API's
  open-project registry and its machine-readable error codes rather than
  growing its own.
- Seven read tools: `list_projects`, `get_document_state`, `list_layers`,
  `get_layer`, `validate_document`, `get_history`, and `get_canvas_preview`
  (a real PNG, as an image content block).
- `--workspace` serves a workspace and its tools take a project name;
  `--project <path>` serves one arbitrary folder and the project argument
  becomes optional — the headless and home-lab flow, unchanged.
- Server instructions that say what Assemblash is, which mode this server is
  in, and that these tools do not write.

### Verified

- **MVP criterion 9 — at least one local MCP client can inspect the
  document.** An integration test spawns the *actual* `assemblash` binary as a
  child process and drives it over a real stdio pipe with the SDK's client
  half: initialize, list tools, call every tool, and compare the document that
  comes back with the one on disk. It runs on Windows and Linux, x86_64 and
  aarch64.
- The same server was additionally driven by the **official TypeScript MCP
  SDK** — a separate implementation in a separate language — reading the
  project list, the layers, the document, the validation report, and a
  480×220 PNG preview.
- The tool list contains **nothing that writes**, and no `get_selection`.
- A project name that is really a path is refused with `invalidProjectId`
  before it reaches the filesystem, over MCP as over HTTP.
- A failure leaves standard output empty: the protocol owns it.

### Notes

- **Read-only by design.** FR-13 divides MCP capabilities into read-only and
  mutating and orders them. The write tools — with dry run, expected versions,
  protected-layer checks, and undo transaction ids — arrive in 0.8.0.
- `list_projects` ships here rather than with the other workspace-aware tools:
  it is read-only, and without it a client has no way to name the thing it
  wants to inspect. `open_project`, which is stateful, is still 0.8.0.
- Tool results are objects, never bare arrays — `{"projects": [...]}` rather
  than `[...]`. MCP requires a tool's output schema to describe an object, and
  a strict client refuses a server that sends anything else. Found by pointing
  the TypeScript SDK at it; there is now a test that every tool's schemas are
  objects.
- Selection is client state (amended FR-7). There is no `get_selection` tool
  and never will be; tools take explicit layer ids.

## [0.6.0] — 2026-08-05

The local HTTP API, and a home for the data it manages. This is the first
network-facing surface, and it listens on `127.0.0.1` only.

Document `schemaVersion`: **1** (unchanged).

### Added

- **Workspace.** On first run the binary creates an OS-appropriate data
  directory — `%APPDATA%\Assemblash`, `$XDG_DATA_HOME/assemblash` or
  `~/.local/share/assemblash`, `~/Library/Application Support/Assemblash` —
  holding `config.toml`, `fonts/`, and `projects/`. `ASSEMBLASH_WORKSPACE`
  overrides it. A project directory stays portable: the workspace is a default
  location, not a container.
- **HTTP API** (`assemblash serve`) over the same operation layer everything
  else uses: projects, document, history, validation, one operations endpoint
  taking an `Operation` with an optional expected version and a dry-run flag,
  undo and redo, asset upload, and PNG preview. Fonts come from the
  workspace store.
- Every failure answers with one envelope — `{"error":{"code","message",
  "details"}}` — with a stable machine-readable code, including a body that
  does not parse (FR-12).
- A `ProjectId` type: a project name is checked to be a single ordinary
  directory name before anything joins it to a path, so there is no code path
  that can be handed `../../etc` (PRD §10.1).
- Published **JSON Schemas** for the document and for operations, served by
  the API from the same generator that writes the committed copies, plus
  generated **TypeScript declarations** at `schema/*.d.ts`.
- `assemblash workspace` prints (and creates) this machine's workspace.

### Fixed

- `NewLayerKind::Text` sent `font_family`, `font_size`, and `line_height` in an
  otherwise camelCase wire format. `rename_all` on an enum renames its
  variants, not the fields of a struct variant, and nothing noticed while the
  only caller built the value in Rust. They are now `fontFamily`, `fontSize`,
  and `lineHeight`; the old spellings are still accepted, so history journals
  written before 0.6.0 keep replaying.

### Verified

- **Path-escape attempts are rejected**: through a project id, a URL-encoded
  separator, a drive letter, a UNC path, a reserved device name, and an
  uploaded filename. Nothing lands outside the workspace.
- **A stale expected version gives a 409** naming the expected and actual
  versions, and leaves the document byte-identical.
- **First run creates a valid workspace**, checked by running it on Windows
  and Linux. The macOS location is a pure function of `HOME` and is unit
  tested rather than executed — macOS joins the CI matrix in 0.10.0.
- An uploaded file is stored under its content hash; the client's filename
  contributes only an extension, and no scratch file is left behind.
- A dry run reports what would happen and changes nothing.
- Rendering through the API refuses a family the store does not have, and two
  previews of an unchanged document are byte-identical.

### Notes

- **`127.0.0.1` only, and not configurable.** Exposing the API to a network
  needs an answer to authentication first (PRD §16.14, open), and a settings
  key is how that decision gets made by accident.
- The server opens each project once and keeps the session, so it is the
  single writer for what it has open. Another process holding the same project
  is a structured 409 with the offending pid, never a wait.
- Not in this release, and not implied by it: browser auto-open, single-
  instance detection, a shutdown button, and `index.db`. Those belong to the
  milestones that need them.
- CI does not compile the generated TypeScript with `tsc` — it is checked
  structurally and for drift against the Rust types. The reference UI in 0.9.0
  is what will compile it in anger.

## [0.5.0] — 2026-08-05

Fonts and render depth. The document has been reproducible since 0.1.0, but a
document is only half the input to a render — this release pins the other half.

Document `schemaVersion`: **1** (unchanged — `blendMode` has been in the schema
since 0.1.0; this release renders it, and widens what it accepts).

### Added

- **Font store**: a directory where every font file is named by the hash of its
  own bytes, with an `index.json` recording family, style, weight, hash,
  provenance, and licence. `verify` re-hashes everything and names the file that
  changed — a font swapped behind the engine's back would otherwise change the
  pixels without changing any document.
- TTF, OTF, TrueType collections, WOFF, and WOFF2 import. Web fonts are
  decompressed on the way in and the *decompressed* bytes are what is stored and
  hashed, so nothing decompresses anything while rendering.
- **One-time installer** for a pinned set of OFL families. What may be installed
  is a manifest committed in this repository, pinned to one commit of the
  upstream font project and to the sha256 of each file; a download that does not
  match is refused rather than stored. It runs only when asked — rendering never
  reaches the network, and fonts already installed keep working with none.
- Blend modes `normal`, `multiply`, and `screen` are rendered. A group whose
  child blends is isolated, so a blend does not reach past the group it is in.
- `assemblash font add`, `list`, `install`, `verify`, `licenses`, and `remove`;
  `--font-store` on `render` and `export`, also readable from
  `ASSEMBLASH_FONT_STORE`.

### Changed

- **The first text baseline now sits one ascent below the layer box, read from
  the font file** — 0.1.0 used one whole font size everywhere, which was
  consistent but not typography. Every rendered image moves slightly; the gate
  goldens were regenerated deliberately and the images reviewed.
- `render` and `export` refuse a document that uses text when no fonts are
  named, rather than falling back to the old placement rule. Two commands that
  place text differently depending on how they were called is worse than one
  that insists on being told.
- A `blendMode` this build does not render — `overlay`, say, from a later
  version — now loads and round-trips verbatim instead of failing to parse. It
  composites normally and is never handed to the renderer.
- `cargo-deny` allows `CDLA-Permissive-2.0`, which covers the Mozilla CA root
  certificate data the installer needs to verify an HTTPS download.

### Verified

- The same document plus the same font bytes hash to the same PNG on Windows
  and Linux, x86_64 and aarch64.
- A family the store does not have is a structured error at every level — store,
  renderer, and command line — and never a substitution.
- Installing verifies the manifest's hash: a tampered download is refused and
  nothing is written.
- Multiply and screen composite correctly through the whole path from
  `blendMode` to pixels, and an isolated group contains its child's blend.
- The store's index is byte-identical whatever order fonts were imported in.

### Notes

- No font binaries ship inside the executable. The deployment story is one small
  static binary, font files are megabytes each, and a sha256 in a committed
  manifest pins them at least as tightly as embedding would.
- The store has no default location yet; it is named explicitly. The workspace
  in 0.6.0 gives it a home.
- FR-7 is **complete at thirteen operations**. `select` is not the fourteenth
  and never was: selection is a client concern, not document state, and the PRD
  was amended accordingly. Earlier entries in this file that say "13 of 14"
  describe what was known at the time.

## [0.4.1] — 2026-08-04

### Fixed

- `assemblash history` printed `operation` for the layout operations instead
  of naming them. The audit trail is meant to say what was done, so a fallback
  label for operations the printer had not been taught about defeated the
  point. Found by using the released 0.4.0 binary.

## [0.4.0] — 2026-08-04

Layout operations. Typed geometry an agent can use instead of guessing at
positions (R2).

Document `schemaVersion`: **1** (unchanged — this milestone adds operations,
not fields).

### Added

- `Align` (left, right, top, bottom, centre horizontally, centre vertically),
  `CenterOnCanvas`, `Distribute`, and `SnapTo`, applied through the operation
  layer like everything else: validated, journalled, and undoable.
- `get_bounding_box` and `find_overlaps` as read-only queries returning data.
  They are not operations and are not journalled.
- `assemblash align`, `center`, `distribute`, `snap`, `bounds`, and
  `overlaps`.
- Bounding boxes now account for rotation, by taking the extent of a layer's
  rotated corners. Grouping uses the same maths, so wrapping a tilted layer no
  longer produces a container too small to hold it — the approximation 0.2
  left behind with a note.

### Verified

- Aligning is idempotent, is deterministic across identical documents, and
  never changes a width, a height, or a rotation.
- Centring puts the set's bounding box on the canvas centre and keeps the
  layers' positions relative to each other.
- Distributing leaves equal gaps whatever order the ids arrive in.
- `find_overlaps` agrees with a brute-force check, is symmetric, and never
  reports a layer against itself.
- Every layout operation undoes to a byte-identical document.

### Notes

- Three behaviours the property tests forced, each documented where it lives:
  movements below a billionth of a pixel are not movements (otherwise
  aligning twice never settles); distribution measures its span from the
  extent of all the layers, not the first and last in sorted order; and gaps
  are never negative, so layers that do not fit end up touching rather than
  being reordered.
- A layer inside a **rotated** group is refused with a typed error rather than
  placed wrongly. This build composes translations; a position quietly wrong
  by a few degrees would be worse than saying no.
- Layout operations take explicit `ids` lists and do not use a selection.
  `select` remains unimplemented — 13 of the 14 operations FR-7 lists.

## [0.3.0] — 2026-08-04

History and the safety core. Every mutation is now recorded, reversible, and
refusable.

Document `schemaVersion`: **1** (unchanged — `version`, `protected`, and
`readOnly` are additive with defaults, and documents written by 0.1.0 and
0.2.0 still load unchanged).

### Added

- Append-only journal at `history/journal.jsonl`: one JSON object per line,
  recording the operation, the actor kind (`human`, `agent`, `script`,
  `adapter`), a timestamp, and the layers touched (PRD §10.5). It is never
  rewritten, so it stays greppable and cannot be quietly revised.
- Undo and redo, across restarts. Rebuilding a state takes the nearest
  snapshot and replays operations forward, reusing the ids the journal
  recorded — which is what makes undo byte-identical rather than merely
  equivalent.
- Transaction ids on every entry, so a write can be undone by id (FR-13).
- `Session`: opening a project takes a lock file, checks expected versions
  (PRD §10.3), and orders writes so a crash cannot lose work.
- Document `version`, incremented per mutation. A caller that passes the
  version it last read gets a structured conflict instead of overwriting work
  it never saw.
- Layer `protected` and `readOnly` flags (PRD §10.2), enforced in the
  operation layer. Deleting a group is refused if any layer inside it is
  protected.
- `assemblash undo`, `redo`, `history`, and `unlock`; `--actor`,
  `--actor-name`, and `--expect-version` on the editing commands.

### Verified

- **Apply then undo produces a byte-identical document**, including after
  closing and reopening the project, and for arbitrary-length histories.
- **A protected layer rejects every mutation** — delete, move, resize,
  rotate, rename, show/hide, lock, group, reorder — and the document is
  unchanged after each refusal (MVP criterion 11).
- **A process killed mid-write recovers cleanly**, on Windows and Linux,
  x86_64 and aarch64. The test aborts a real `assemblash` process at an exact
  point in the write path — after the journal append, and between writing the
  temporary document file and renaming it — then reopens the project and
  checks nothing was lost or corrupted.

### Notes

- There is deliberately **no operation to set `protected` or `readOnly`**. An
  agent that could unprotect a layer is an agent that is not held by
  protection at all; the flags are set in the document, and later by an
  authorized surface.
- Opening a project reconciles against the document's recorded version rather
  than by comparing content, so editing `document.json` by hand remains
  supported (FR-9). Hand edits are not in the journal, so they are not part of
  undo.
- Asset import is not undoable: reversing a file copy would mean deciding
  whether to delete the user's file.
- `select` is still not implemented — 13 of the 14 operations FR-7 lists.

## [0.2.0] — 2026-08-04

The full layer model. Every mutation of a document now goes through one
operation layer, which is what the HTTP API and the MCP server will be
transports over rather than parallel implementations of.

Document `schemaVersion`: **1** (unchanged — the new layer kind is additive,
and documents written by 0.1.0 still load unchanged).

### Added

- Operation layer (`assemblash-core::ops`). Applying is transactional: the
  operation runs against a copy, the result is validated, and only then is it
  written back. A refused operation leaves the document exactly as it was,
  never half-applied. Operations are serializable, so the value an agent sends
  is the value that can be journalled.
- Dry run (PRD §10.4): what an operation would do, without doing it.
- Thirteen of the fourteen operations FR-7 lists: create, update, delete,
  duplicate, move, resize, rotate, reorder, group, ungroup, show/hide,
  lock/unlock, rename. Grouping boxes layers by their bounding box and re-bases
  them, so the picture does not move; ungrouping puts them back.
- SVG layer type, referencing an imported SVG asset.
- Locked layers refuse changes unless a request says explicitly to override,
  which is also the only way to unlock one.
- `assemblash add-svg`, and the CLI now reports what an SVG import removed.

### Security

- Imported SVGs are rewritten to an allowlisted subset of themselves before
  they are stored. Scripts, event handlers, `foreignObject`, and references to
  anything outside the file are removed; only same-document fragments and
  `data:` image URIs survive. A DOCTYPE is refused outright, which closes off
  entity expansion.
- Deeply nested markup is refused before it reaches the XML parser. Found by
  the no-panic property tests: a few hundred bytes of nested elements
  overflows the stack inside the parser, and a stack overflow aborts the
  process rather than returning an error.
- Sanitising happens at import, so everything under a project's `assets/`
  directory is safe by construction.

### Verified

- Property tests: arbitrary sequences of operations either succeed and leave a
  valid document, or are refused and leave it byte-identical. Group then
  ungroup restores every layer's position. A layer cannot be moved inside
  itself. Duplicating a group mints new ids for the whole copied subtree.
- No-panic tests: hostile operations — ids that do not exist, indices past the
  end, NaN, infinity, `f64::MAX` — applied singly and in sequence, and
  arbitrary bytes fed to the SVG importer. Only a valid document or a typed
  error is accepted.
- A document written by 0.1.0 still loads and validates.

### Not included

- `select`, the fourteenth FR-7 operation. Whether selection belongs to the
  document or to each client changes the API, the MCP tools, and the UI, so it
  is a product decision rather than something to settle while writing code. It
  is not implemented, and FR-7 is therefore not complete.

## [0.1.0] — 2026-08-04

First release with running code: the Phase 0 vertical slice (PRD §13). It
proves the rendering approach and nothing more — there is no HTTP API, no MCP
server, no undo, and no user interface yet.

Document `schemaVersion`: **1** (initial).

### Added

- Cargo workspace: `assemblash-core` (document model, validation, storage),
  `assemblash-renderer` (SVG and PNG), and the `assemblash` binary.
- Document schema version 1: canvas, assets, and a nested layer tree of text,
  image, and group layers, with z-order, transforms, and opacity. Unknown JSON
  keys are preserved through a load-and-save cycle. Reserved fields
  (`blendMode`, `effects`, `constraints`, text `runs`) exist with defaults and
  round-trip untouched; nothing interprets them yet.
- JSON Schema for the document, generated from the types and committed at
  `schema/document.schema.json`.
- Validation reporting every problem in one pass as typed errors (NFR-4):
  dimensions, opacity, colours, duplicate ids, dangling asset references, and
  asset paths that try to leave the project (PRD §10.1).
- Project storage (FR-9): `document.json` plus an `assets/` directory. Saves
  are written to a temporary file and renamed into place. Assets are copied in
  and stored under their content hash, which also detects a file edited behind
  the engine's back.
- Rendering: document to SVG as a pure function, then SVG to PNG through
  resvg. Exported PNGs carry document id, schema version, and renderer version
  as metadata (FR-11), plus an optional caller-supplied timestamp.
- Fonts are loaded only from files named by the caller. There is no system
  font fallback anywhere in the pipeline; a missing family is an error, never
  a substitution.
- `assemblash` command line tool: `new`, `add-text`, `add-image`, `render`,
  `export`, `show`. Scaffolding for the spike, not the intended interface.
- CI on Windows and Linux, x86_64 and aarch64 (NFR-2), with formatting,
  clippy, and a dependency licence allowlist (R8) enforced.

### Verified

- The Phase 0 renderer gate passes on all four CI targets: a document survives
  save, reload, and re-render with an identical image; six reference renders
  hash bit-identically across both operating systems and both architectures;
  Arabic joins and runs right-to-left, Japanese draws, and combining
  diacritics compose; a screen blend mode and a Gaussian blur rasterize
  correctly.
- Release binaries are attached for the same four targets. macOS is not yet
  built or tested.

### Decided

- License: Apache-2.0 (PRD decision 16.11).
- Versioning: SemVer releases with an independent integer document
  `schemaVersion` (PRD decision 16.13).
- Implementation stack: Rust single-binary engine; SVG-first rendering via
  `resvg`/`tiny-skia`; embedded-then-HTTP API; MCP over stdio
  (PRD decisions 16.1, 16.2, 16.5, 16.6 — full rationale in PRD §16.1).
- The renderer choice is settled: resvg passed the Phase 0 gate, so the Skia
  fallback is not being taken.
