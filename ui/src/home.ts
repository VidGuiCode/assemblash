import * as api from "./api.js";

export const HOME_PAGE_SIZE = 200;
const PREFERENCES = "assemblash-home-v1";
export type ProjectList = Awaited<ReturnType<typeof api.listProjectsWithUnreadable>>;
export interface HomePreferences {
  sort: "modified" | "name";
  templatesOnly: boolean;
}
interface HomeState extends HomePreferences {
  visible: boolean;
  query: string;
  limit: number;
  list: ProjectList | null;
  more: boolean;
  error: string | null;
  loading: boolean;
  legacy: boolean;
}

/** Read the two per-browser choices. A workspace and a search are never stored. */
export function readHomePreferences(): HomePreferences {
  try {
    const saved = JSON.parse(localStorage.getItem(PREFERENCES) ?? "null");
    return { sort: saved?.sort === "name" ? "name" : "modified", templatesOnly: saved?.templatesOnly === true };
  } catch {
    return { sort: "modified", templatesOnly: false };
  }
}

export function projectListKey(list: ProjectList): string {
  return JSON.stringify([list.projects, list.unreadable]);
}

/** One source of truth for the Home controls, independently of the + picker.
 * A late search result cannot replace the list of a later query or view.
 */
export class HomeModel {
  private state: HomeState = {
    visible: false, ...readHomePreferences(), query: "", limit: HOME_PAGE_SIZE,
    list: null, more: false, loading: true, error: null, legacy: false,
  };
  private readonly listeners = new Set<() => void>();
  private request: AbortController | null = null;
  private key = "";
  scrollTop = 0;

  snapshot = (): HomeState => this.state;
  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  private update(patch: Partial<HomeState>): void {
    this.state = { ...this.state, ...patch };
    for (const listener of this.listeners) listener();
  }

  showLoading(): void {
    this.update({ visible: true, loading: true, error: null });
  }

  show(seed?: ProjectList): void {
    const legacy = seed?.projects.some((project) => api.galleryThumbnailUrl(project) === null);
    this.update(legacy ? { visible: true, legacy, templatesOnly: false, sort: "modified" } : { visible: true });
    void this.refresh(seed);
  }

  showError(error: unknown): void {
    this.update({ visible: true, loading: false, error: error instanceof Error ? error.message : String(error) });
  }

  hide(): void {
    this.request?.abort();
    this.request = null;
    this.update({ visible: false });
  }

  /** A confirmed rename or deletion also invalidates an older list in flight. */
  forget(id: string): void {
    this.request?.abort();
    this.request = null;
    this.key = "";
    const list = this.state.list;
    if (list) {
      this.update({
        loading: false,
        list: {
          projects: list.projects.filter((row) => row.id !== id),
          unreadable: list.unreadable.filter((row) => row.id !== id),
        },
      });
    }
  }

  setQuery(patch: Partial<HomePreferences & { query: string }>): void {
    this.scrollTop = 0;
    this.update({ ...patch, limit: HOME_PAGE_SIZE });
    if (patch.sort !== undefined || patch.templatesOnly !== undefined) {
      const { sort, templatesOnly } = this.state;
      try {
        localStorage.setItem(PREFERENCES, JSON.stringify({ sort, templatesOnly }));
      } catch {
        // The choices still apply to this page.
      }
    }
    void this.refresh();
  }

  showMore(): void {
    this.update({ limit: this.state.limit + HOME_PAGE_SIZE });
    void this.refresh();
  }

  /** Reuse the unfiltered workspace list for the default view. It has one
   * extra row so Show more does not require a separate count request. */
  async refresh(seed?: ProjectList, poll = false): Promise<void> {
    if (!this.state.visible || (poll && this.request)) return;
    this.request?.abort();
    const request = new AbortController();
    this.request = request;
    if (!poll) this.update({ loading: true, error: null });
    const { query, sort, templatesOnly, limit } = this.state;
    const shared = seed && !query.trim() && sort === "modified" && !templatesOnly &&
      (limit === HOME_PAGE_SIZE || seed.projects.length < HOME_PAGE_SIZE + 1);
    try {
      const result = shared ? seed : await api.listProjectsWithUnreadable(query.trim(), limit + 1, {
        sort, templatesOnly, signal: request.signal,
      });
      if (request.signal.aborted) return;
      const key = projectListKey(result);
      const more = result.projects.length > limit;
      if (key === this.key && more === this.state.more && this.state.list?.projects.length === Math.min(limit, result.projects.length)) {
        if (this.state.loading || this.state.error) this.update({ loading: false, error: null });
        return;
      }
      this.key = key;
      const legacy = result.projects.length > 0
        ? result.projects.some((project) => api.galleryThumbnailUrl(project) === null)
        : this.state.legacy;
      this.update({
        list: { projects: result.projects.slice(0, limit), unreadable: result.unreadable },
        more, legacy, loading: false, error: null,
      });
    } catch (error) {
      if (!request.signal.aborted) {
        this.update({ loading: false, error: error instanceof Error ? error.message : String(error) });
      }
    } finally {
      if (this.request === request) this.request = null;
    }
  }
}
