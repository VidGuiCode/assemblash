/** Fold case and accents once when opening the palette. Keep the original label
 * for display. A query never needs another read of the document or server. */
const fold = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export interface SearchItem {
  label: string;
  group: string;
  keywords?: string;
}

export function commandIndex<T extends SearchItem>(items: readonly T[]) {
  return items.map((item) => ({
    item,
    text: fold(item.label),
    extra: fold(`${item.group} ${item.keywords ?? ""}`),
  }));
}

/** Prefer exact matches, then words and substrings, then short gaps. */
function score(text: string, word: string): number {
  const found = text.indexOf(word);
  if (found === 0) return text.length === word.length ? 0 : 1;
  if (found > 0) return (text[found - 1] === " " ? 2 : 3) + found / (text.length + 1);
  let first = -1;
  let last = -1;
  for (const letter of word) {
    last = text.indexOf(letter, last + 1);
    if (last < 0) return Infinity;
    if (first < 0) first = last;
  }
  return 5 + (last - first + 1 - word.length) * 0.1 + first * 0.01;
}

export function searchCommands<T extends SearchItem>(
  index: ReturnType<typeof commandIndex<T>>, query: string, limit = 60,
): T[] {
  const words = fold(query.trim()).split(/\s+/).filter(Boolean);
  if (!words.length) return index.slice(0, limit).map((entry) => entry.item);
  const matches: { item: T; rank: number }[] = [];
  for (const { item, text, extra } of index) {
    let rank = 0;
    for (const word of words) {
      rank += Math.min(score(text, word), 4 + score(extra, word));
      if (!Number.isFinite(rank)) break;
    }
    if (Number.isFinite(rank)) matches.push({ item, rank });
  }
  return matches.sort((a, b) => a.rank - b.rank).slice(0, limit).map((match) => match.item);
}
