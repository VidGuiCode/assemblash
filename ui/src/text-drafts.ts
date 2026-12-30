/** Drafts belong to one browser tab. They never enter a document until an edit succeeds. */
export interface TextTarget {
  project: string;
  root: string;
  document: string;
  layer: string;
}

export interface TextDraft extends TextTarget {
  text: string;
  from: string;
  pending: boolean;
  confirm: boolean;
}

const storageKey = "assemblash-inline-text-v1";

function matches(a: TextTarget, b: TextTarget): boolean {
  return a.project === b.project && a.root === b.root && a.document === b.document && a.layer === b.layer;
}

export class TextDrafts {
  private entries: TextDraft[] = [];
  private readonly restored = new WeakSet<TextDraft>();

  latest(target: TextTarget): TextDraft | undefined {
    return this.entries.filter(one => matches(one, target) && !one.pending).at(-1);
  }

  /** A second editor must not overwrite an earlier request that still waits. */
  start(target: TextTarget, from: string): TextDraft {
    for (const one of this.entries) if (matches(one, target)) one.confirm = true;
    const draft = { ...target, from, text: from, pending: false, confirm: false };
    this.entries.push(draft);
    return draft;
  }

  remove(draft: TextDraft): void {
    this.entries = this.entries.filter(one => one !== draft);
  }

  rename(project: string, next: string): void {
    for (const one of this.entries) if (one.project === project) one.project = next;
  }

  forget(project: string): void {
    this.entries = this.entries.filter(one => one.project !== project);
  }

  /** Switching tabs later must not cover an unrelated message with the same warning. */
  takeReminders(project: string, root: string): TextDraft[] {
    return this.entries.filter(one => one.project === project && one.root === root && this.restored.delete(one));
  }

  /** Keep only a handover across navigation. Storage may be disabled or full. */
  save(storage: () => Storage): boolean {
    try {
      const saved = this.entries.map(({ project, root, document, layer, text }) => ({ project, root, document, layer, text }));
      if (saved.length) storage().setItem(storageKey, JSON.stringify(saved));
      else storage().removeItem(storageKey);
      return true;
    } catch {
      return !this.entries.length;
    }
  }

  restore(storage: () => Storage): void {
    try {
      const raw = storage().getItem(storageKey);
      if (!raw) return;
      storage().removeItem(storageKey);
      const entries: unknown = JSON.parse(raw);
      if (!Array.isArray(entries)) return;
      for (const one of entries) {
        if (!one || !["project", "root", "document", "layer", "text"].every(key => typeof one[key] === "string")) continue;
        const { project, root, document, layer, text } = one;
        const draft = { project, root, document, layer, text, from: text, pending: false, confirm: true };
        this.entries.push(draft);
        this.restored.add(draft);
      }
    } catch {
      // Invalid or unavailable session storage must not stop Studio.
    }
  }
}
