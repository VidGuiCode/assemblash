// Each export format through the dialog of Studio, for the browser checks that
// compare bytes.
const FORMATS = [["png"], ["jpeg"], ["webp"], ["svg"], ["pdf", "raster"], ["pdf", "vector"], ["pdf", "raster", "print"], ["pdf", "vector", "print"]];

/**
 * Exports the shown page in each format with the export dialog of Studio.
 * Answers the size and the SHA-256 of each file, or `!` and the message.
 */
export async function exportEveryFormat(page, label) {
  const files = {};
  await page.evaluate(`window.dispatchEvent(new Event("assemblash:export-open"))`);
  await page.waitFor(`document.querySelector("#export-dialog").dataset.state === "open" && document.querySelector("#export-formats")`, "the export dialog");
  for (const [format, mode, print] of FORMATS) {
    const name = [label, format, mode, print].filter(Boolean).join("-");
    const pick = async (group, attribute, value) => {
      const node = `document.querySelector('${group} [${attribute}="${value}"]')`;
      await page.waitFor(node, `${name}: ${value}`);
      await page.evaluate(`${node}.click()`);
      await page.waitFor(`${node}.getAttribute("aria-checked") === "true"`, `${name}: ${value} selected`);
    };
    await pick("#export-formats", "data-format", format);
    if (mode) await pick("#export-pdf-mode", "data-pdf-mode", mode);
    if (format !== "svg" && mode !== "vector") await pick("#export-options", "data-resolution", "original");
    if (format === "pdf") {
      await page.waitFor(`document.querySelector("#export-print")`, "the print switch");
      if (await page.evaluate(`document.querySelector("#export-print").checked !== ${Boolean(print)}`)) await page.click("#export-print");
    }
    await page.evaluate(`(() => {
      const input = document.querySelector("#export-name");
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(input, ${JSON.stringify(name)});
      input.dispatchEvent(new Event("input", { bubbles: true })); input.dispatchEvent(new Event("change", { bubbles: true }));
    })()`);
    await page.waitFor(`document.querySelector("#export-name").value === ${JSON.stringify(name)}`, "the file name");
    await page.click("#export-confirm");
    await page.waitFor(`document.querySelector("#export-error") || (!document.querySelector("#export-download").hidden && document.querySelector("#export-download").download.startsWith(${JSON.stringify(`${name}.`)}))`, `${name}: the download`, 60000);
    const data = await page.evaluate(`(async () => {
      const error = document.querySelector("#export-error");
      if (error) return "!" + error.textContent;
      const bytes = new Uint8Array(await (await fetch(document.querySelector("#export-download").href)).arrayBuffer());
      return bytes.length + ":" + [...new Uint8Array(await crypto.subtle.digest("SHA-256", bytes))].map((one) => one.toString(16).padStart(2, "0")).join("");
    })()`);
    files[[format, mode, print].filter(Boolean).join("-")] = data;
  }
  await page.click("#export-cancel");
  await page.waitFor(`document.querySelector("#export-dialog").dataset.state === "closed"`, "the export dialog closed");
  return files;
}
