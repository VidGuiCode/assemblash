// Read the actual selected controls in both colour schemes. A translucent
// selection uses the modal's surface underneath it, down to the page colour.
import assert from "node:assert/strict";

function measure(group) {
  const button = document.querySelector(`${group} [aria-checked="true"]`);
  if (!button) throw new Error(`No selection in ${group}`);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const context = canvas.getContext("2d");
  const luminance = (colours) => {
    context.clearRect(0, 0, 1, 1);
    for (const colour of colours) {
      context.fillStyle = colour;
      context.fillRect(0, 0, 1, 1);
    }
    const [r, g, b] = Array.from(context.getImageData(0, 0, 1, 1).data).map((value) => {
      const c = value / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const backgrounds = [];
  for (let node = button; node; node = node.parentElement) {
    backgrounds.unshift(getComputedStyle(node).backgroundColor);
  }
  const background = luminance(backgrounds);
  const ratio = (colour) => {
    const ink = luminance([...backgrounds, colour]);
    return (Math.max(ink, background) + 0.05) / (Math.min(ink, background) + 0.05);
  };
  const text = [...button.querySelectorAll("b, .mantine-Text-root")].map((node) => ratio(getComputedStyle(node).color));
  return {
    selection: button.dataset.format ?? button.dataset.resolution ?? button.dataset.pages ?? button.dataset.pdfMode ?? button.dataset.pageSize,
    text: text.length ? Math.min(...text) : 0,
    icon: ratio(getComputedStyle(button.querySelector("i")).color),
    mark: ratio(getComputedStyle(button).borderLeftColor),
  };
}

export async function checkSelectedContrast(page, group, expected) {
  const result = {};
  const original = await page.evaluate("document.documentElement.dataset.mantineColorScheme");
  try {
    for (const theme of ["dark", "light"]) {
      await page.evaluate(`document.documentElement.dataset.mantineColorScheme = ${JSON.stringify(theme)}`);
      const measured = await page.evaluate(`(${measure.toString()})(${JSON.stringify(group)})`);
      const description = `${theme} ${group} ${JSON.stringify(measured)}`;
      assert.equal(measured.selection, expected, description);
      assert.ok(measured.text >= 4.5, description);
      assert.ok(measured.icon >= 3 && measured.mark >= 3, description);
      result[theme] = measured;
    }
  } finally {
    await page.evaluate(`document.documentElement.dataset.mantineColorScheme = ${JSON.stringify(original)}`);
  }
  return result;
}
