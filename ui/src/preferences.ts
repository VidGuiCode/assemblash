/** A blocked or full browser store keeps choices for this page only. */
const temporary = new Map<string, string>();

export function pagePreference(key: string): string | null {
  const value = temporary.get(key);
  if (value !== undefined) return value;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function savePagePreference(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
    temporary.delete(key);
  } catch {
    temporary.set(key, value);
  }
}

const layoutKey = (part: string) => `assemblash-layout-v1-${part}`;
export const panelPreference = (part: string) => pagePreference(layoutKey(part));
export const savePanelPreference = (part: string, value: string) => savePagePreference(layoutKey(part), value);
