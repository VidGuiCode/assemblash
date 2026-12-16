import { flatten, layersOf, type Document } from "./api.js";

/** Match the paint control and keep a single swatch for opaque RGBA and RGB. */
function solid(value: unknown): string | null {
  if (typeof value !== "string" || !/^#[\da-f]{6}([\da-f]{2})?$/i.test(value)) return null;
  return value.toLowerCase().replace(/^(#[\da-f]{6})ff$/, "$1");
}

/** Read paint fields only. An id, a text fragment or asset metadata can also look like a colour. */
export function documentSwatches(document: Document): string[] {
  const found = new Set<string>();
  const add = (value: unknown) => {
    const color = solid(value);
    if (color) found.add(color);
  };
  const paint = (value: unknown) => {
    if (typeof value === "string") add(value);
    if (value && typeof value === "object" && "stops" in value && Array.isArray(value.stops)) {
      for (const stop of value.stops) add(stop?.color);
    }
  };
  paint(document.canvas.background);
  for (const { layer } of flatten(layersOf(document))) {
    if (layer.type === "shape") paint(layer.fill);
    if (layer.type === "text") {
      paint(layer.color);
      for (const run of layer.runs ?? []) {
        if (run && typeof run === "object" && "color" in run) paint(run.color);
      }
    }
    if (layer.type === "text" || layer.type === "shape") paint(layer.stroke?.color);
    for (const effect of layer.effects ?? []) {
      if (effect && typeof effect === "object" && "color" in effect) paint(effect.color);
    }
  }
  for (const { properties } of document.presets ?? []) {
    paint(properties.color);
    paint(properties.fill);
    paint(properties.stroke?.color);
  }
  return [...found];
}

export function recentSwatches(previous: string[], next: string): string[] {
  const color = solid(next);
  return color ? [color, ...previous.filter((one) => one !== color)].slice(0, 8) : previous;
}
