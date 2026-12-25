import { en } from "./locale-en.js";
import { fr } from "./locale-fr.js";
import { de } from "./locale-de.js";

export type MessageKey = keyof typeof en;
export type Locale = "en" | "fr" | "de" | "pseudo";

const STORAGE_KEY = "assemblash.language";
const catalogues: Record<Exclude<Locale, "pseudo">, Record<MessageKey, string>> = {
  en,
  fr,
  de,
};

function normaliseLocale(value: string | null | undefined): Locale {
  return value === "fr" || value === "de" || value === "pseudo" ? value : "en";
}

function savedLocale(): Locale {
  try {
    return normaliseLocale(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return "en";
  }
}

let locale: Locale = typeof window === "undefined" ? "en" : savedLocale();

export function getLocale(): Locale {
  return locale;
}

export function setLocale(value: string): void {
  locale = normaliseLocale(value);
  try {
    window.localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // The selection still applies to this page when storage is disabled.
  }
  document.documentElement.lang = locale === "pseudo" ? "en" : locale;
  bindTranslations();
  window.dispatchEvent(new Event("assemblash:localechange"));
}

function pseudo(value: string): string {
  return `⟦${value.replace(/\{[a-zA-Z][a-zA-Z0-9]*\}|[A-Za-z]/g, (part) =>
    part.startsWith("{") ? part : `${part}${"aeiouAEIOU".includes(part) ? part : ""}`,
  )}⟧`;
}

export function t(key: MessageKey, values: Record<string, string | number> = {}): string {
  const text = locale === "pseudo" ? en[key] : catalogues[locale][key];
  const source = text ?? en[key] ?? `[${key}]`;
  return (locale === "pseudo" ? pseudo(source) : source).replace(/\{([a-zA-Z][a-zA-Z0-9]*)\}/g, (match, name: string) =>
    Object.hasOwn(values, name) ? String(values[name]) : match,
  );
}

// Reuse ICU formatters across all cards and rows in one locale.
let cached: { language: string; numbers: Intl.NumberFormat; plurals: Intl.PluralRules; group: string; decimal: string } | undefined;

function formatters() {
  const language = locale === "pseudo" ? "en" : locale;
  if (cached?.language !== language) {
    const numbers = new Intl.NumberFormat(language);
    const parts = numbers.formatToParts(1234567.5);
    const mark = (type: "group" | "decimal") => parts.find((part) => part.type === type)!.value;
    cached = { language, numbers, plurals: new Intl.PluralRules(language), group: mark("group"), decimal: mark("decimal") };
  }
  return cached;
}

export function formatNumber(value: number): string {
  return formatters().numbers.format(value);
}

/** The time of day, with seconds. */
export function formatTime(value: Date): string {
  return new Intl.DateTimeFormat(locale === "pseudo" ? "en" : locale, { timeStyle: "medium" }).format(value);
}

/** A stored number as the text of a field: every digit, no groups, and the decimal mark of the language. */
export function numberText(value: number): string {
  const text = String(value);
  return (text.includes("e") ? value.toLocaleString("en-US", { useGrouping: false, maximumFractionDigits: 20 }) : text)
    .replace(".", formatters().decimal);
}

/**
 * Reads a number as this language writes it: its decimal mark, and groups of
 * three digits as `formatNumber` makes them. `null` for each other text. So
 * `1,500` is 1500 in English and 1.5 in German, and `1.500` is no English
 * number with a group. Text that a reader could take for another number, such
 * as `0,500` in English, is `null` too.
 */
export function readNumber(text: string): number | null {
  const { group, decimal } = formatters();
  // French groups with a narrow space. A keyboard gives an ordinary one.
  const spaced = /\s/.test(group);
  const plain = (spaced ? text.trim().replace(/[ \u00a0\u2009\u202f]/g, group) : text.trim()).replace("\u2212", "-");
  const literal = (mark: string): string => mark.replace(/[.\s]/g, (one) => `\\u${one.charCodeAt(0).toString(16).padStart(4, "0")}`);
  const whole = `(?:\\d+|[1-9]\\d{0,2}(?:${literal(group)}\\d{3})+)`;
  if (!new RegExp(`^[+-]?(?:${whole}(?:${literal(decimal)}\\d*)?|${literal(decimal)}\\d+)$`).test(plain)) return null;
  return Number(plain.replaceAll(group, "").replace(decimal, ".")) + 0;
}

export function formatCount(key: string, count: number, values: Record<string, string | number> = {}): string {
  const category = formatters().plurals.select(count);
  const candidate = `${key}.${category}` as MessageKey;
  const fallback = `${key}.other` as MessageKey;
  const selected = Object.hasOwn(en, candidate) ? candidate : fallback;
  return t(selected, { ...values, count: formatNumber(count) });
}

const translatedAttributes = new Set(["title", "placeholder", "aria-label", "aria-description", "alt"]);

export function bindTranslations(root: ParentNode = document): void {
  const elements: Element[] = [];
  if (root instanceof Element) elements.push(root);
  elements.push(...root.querySelectorAll("[data-i18n], [data-i18n-attr], [data-i18n-count]"));
  for (const element of elements) {
    const textKey = element.getAttribute("data-i18n");
    if (textKey && Object.hasOwn(en, textKey)) {
      element.textContent = t(textKey as MessageKey);
    }
    const countKey = element.getAttribute("data-i18n-count");
    const count = Number(element.getAttribute("data-count"));
    if (countKey && Number.isFinite(count) && Object.hasOwn(en, `${countKey}.other`)) {
      element.textContent = formatCount(countKey, count);
    }
    const attributes = element.getAttribute("data-i18n-attr");
    if (!attributes) continue;
    for (const binding of attributes.split(";")) {
      const separator = binding.indexOf(":");
      if (separator < 0) continue;
      const attribute = binding.slice(0, separator).trim();
      const key = binding.slice(separator + 1).trim();
      if (translatedAttributes.has(attribute) && Object.hasOwn(en, key)) {
        element.setAttribute(attribute, t(key as MessageKey));
      }
    }
  }
}

if (typeof document !== "undefined") {
  document.documentElement.lang = locale === "pseudo" ? "en" : locale;
  const start = (): void => {
    bindTranslations();
    new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (node instanceof Element) bindTranslations(node);
        }
      }
    }).observe(document.body, { childList: true, subtree: true });
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
}
