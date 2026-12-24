// The list of warnings and refusals in the export dialog, and its requests.

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Badge, Button, Group, Paper, Stack, Text } from "@mantine/core";

import * as api from "./api.js";
import type { ExportPages } from "./export-pages.js";
import { Repeater, reviewRows, rowAction, sameContent, type ReviewRow } from "./export-review.js";
import { formatCount, formatNumber, formatTime, t } from "./i18n.js";

/** What the export of the choice would send. */
export interface ReviewRequest {
  project: string;
  name: string;
  scale: number;
  options: api.ExportOptions;
  /** See `reviewKey`. */
  key: string;
}

/** An answer, with the choice and the moment that it is for. */
interface HeldReview {
  answer: api.ExportReview;
  key: string;
  /** The value of `doubts` when the request left. */
  doubts: number;
  at: Date;
}

export interface ExportReviewState {
  on: boolean;
  checking: boolean;
  held: HeldReview | null;
  /** Whether `held` is for the choice and the pages that the dialog shows. */
  current: boolean;
  failure: string | null;
  /** Counts the times that the person asked, so the list comes into view. */
  asks: number;
  press(): void;
  /** Forgets everything. `start` checks as soon as there is a request. */
  reset(start: boolean): void;
  /** See `ExportController.changed`. */
  changed(project: string | null, hidden: boolean): void;
  /**
   * After a new reading of the page list: looks for another font. The event
   * of a font is also the event of a change to a page, so the event alone
   * says nothing.
   */
  recheckFonts(): Promise<void>;
  /** The page list could not be read, so nobody knows whether the answer is still true. */
  unread(): void;
}

/**
 * Keeps the review of the choice in the dialog up to date, from the first
 * press until the dialog closes. An answer shows only in the opening of the
 * dialog that asked for it.
 */
export function useExportReview(input: {
  /** `null` while there is nothing to check. */
  request: ReviewRequest | null;
  project: string | null;
  list: ExportPages | null;
  settled(): Promise<void>;
  explain(error: unknown): string;
  /** Reads the page list again, without a change of the choice. */
  readList(): void;
}): ExportReviewState {
  const latest = useRef(input);
  latest.current = input;
  const [on, setOn] = useState(false);
  const [checking, setChecking] = useState(false);
  const [held, setHeld] = useState<HeldReview | null>(null);
  const [failure, setFailure] = useState<string | null>(null);
  /** Counts the hints that no revision shows: fonts, and the projects of a page set. */
  const [doubts, setDoubts] = useState(0);
  const doubtsNow = useRef(0);
  const [asks, setAsks] = useState(0);
  /** Counts the openings. */
  const opening = useRef(0);
  /** The choice of the newest request, sent or about to leave. */
  const asked = useRef<string | null>(null);
  /** The fonts before the newest request. */
  const fonts = useRef<string | null>(null);
  /** The page list was another one, and the dialog reads it. */
  const listRefused = useRef(false);
  /** The newest request got no answer. */
  const cut = useRef(false);

  const checks = useRef<Repeater | null>(null);
  checks.current ??= new Repeater(async () => {
    const token = opening.current;
    const stale = () => token !== opening.current;
    setChecking(true);
    try {
      // The check sees the edits that the person made before it.
      await latest.current.settled();
      const request = latest.current.request;
      if (stale() || !request) return;
      asked.current = request.key;
      const at = doubtsNow.current;
      try {
        fonts.current = await api.fontsKey();
        if (stale()) return;
        const answer = await api.reviewExport(request.project, request.name, request.scale, request.options);
        if (stale()) return;
        listRefused.current = false;
        cut.current = false;
        if (answer === null) {
          setHeld(null);
          setFailure(t("export.reviewUnavailable"));
          return;
        }
        setFailure(null);
        setHeld({ answer, key: request.key, doubts: at, at: new Date() });
        const now = latest.current;
        if (now.project && !sameContent(answer, now.project, now.list)) now.readList();
      } catch (error) {
        if (stale()) return;
        cut.current = !(error instanceof api.ApiError);
        if (error instanceof api.ApiError && (error.code === "pageListChanged" || error.code === "noSuchPage")) {
          listRefused.current = true;
          latest.current.readList();
          return;
        }
        // Without a connection the old list still helps. A refusal has no list.
        if (error instanceof api.ApiError) setHeld(null);
        setFailure(error instanceof api.ConnectionError ? t("export.reviewNoConnection") : latest.current.explain(error));
      }
    } finally {
      if (!stale()) setChecking(false);
    }
  });
  const review = checks.current;
  const doubt = (quiet?: number) => {
    doubtsNow.current += 1;
    setDoubts(doubtsNow.current);
    review.hint(quiet);
  };

  const { request, project, list } = input;
  const key = request?.key ?? null;
  // Another choice.
  useEffect(() => {
    if (!on || key === null || key === asked.current) return;
    asked.current = key;
    review.now();
  }, [on, key, review]);
  // A page has other content than the answer. While a check runs, its answer
  // is compared with the list.
  useEffect(() => {
    if (!on || key === null || !project || review.active) return;
    if (listRefused.current) {
      listRefused.current = false;
      review.hint();
    } else if (held && held.key === key && !sameContent(held.answer, project, list)) {
      review.hint(0);
    }
  }, [on, key, project, list, held, review]);
  useEffect(() => () => { opening.current += 1; review.cancel(); }, [review]);

  return {
    on,
    checking,
    held,
    failure,
    asks,
    current: held !== null && failure === null && held.key === key && held.doubts === doubts
      && project !== null && sameContent(held.answer, project, list),
    press() {
      if (checking || key === null) return;
      asked.current = key;
      setAsks(asks + 1);
      setOn(true);
      review.now();
    },
    reset(start) {
      opening.current += 1;
      asked.current = null;
      listRefused.current = false;
      cut.current = false;
      fonts.current = null;
      review.cancel();
      if (start) setAsks(asks + 1);
      setOn(start);
      setChecking(false);
      setHeld(null);
      setFailure(null);
    },
    changed(of, hidden) {
      if (!on) return;
      const set = latest.current.request?.options.pages !== undefined;
      // The page list has the revisions of the project in the dialog. For the
      // other projects of a page set, there is only the hint.
      const member = set && (of === null || held === null || held.answer.pages.some((page) => page.project === of));
      if (member || (hidden && of === latest.current.project)) doubt();
    },
    async recheckFonts() {
      // The connection is back.
      if (on && cut.current) return doubt(0);
      const before = fonts.current, token = opening.current;
      if (!on || before === null) return;
      const now = await api.fontsKey().catch(() => null);
      if (token === opening.current && fonts.current === before && now !== before) doubt(0);
    },
    unread() {
      if (on) doubt();
    },
  };
}

/** Rows that the list draws at first, and that "Show more" adds. */
const ROWS = 200;

export function ReviewPanel({ review, project, set, missing, onShow }: {
  review: ExportReviewState;
  /** The project of the dialog. */
  project: string;
  /** Whether the export is a page set. */
  set: boolean;
  /** Why the choice cannot be checked. */
  missing: string | null;
  onShow: (row: ReviewRow) => void;
}) {
  const [limit, setLimit] = useState(ROWS);
  const title = useRef<HTMLHeadingElement>(null);
  const area = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  /** The last question whose answer came into view. */
  const seen = useRef(0);
  /** The control of the list that had the focus last. */
  const last = useRef<Element | null>(null);
  /** The row that gets the focus after "Show more". */
  const next = useRef<string | null>(null);
  /** The entry on which the person pressed Enter. */
  const pressed = useRef<string | null>(null);

  const rows = review.held ? reviewRows(review.held.answer) : [];
  const shown = rows.slice(0, limit);
  useEffect(() => {
    if (next.current !== null) {
      const row = [...area.current?.querySelectorAll<HTMLElement>("[data-review-row]") ?? []]
        .find((one) => one.dataset["reviewRow"] === next.current);
      next.current = null;
      (row?.querySelector<HTMLElement>("button") ?? row)?.focus();
      return;
    }
    // The entry with the focus is corrected, so the focus goes to the heading.
    if (!last.current || last.current.isConnected) return;
    last.current = null;
    if (!document.activeElement || document.activeElement === document.body) title.current?.focus();
  });

  // The dialog can be longer than the window, and the list is at its end.
  const answered = !review.checking && (review.held !== null || review.failure !== null);
  useEffect(() => {
    if (seen.current === review.asks) return;
    if (answered) seen.current = review.asks;
    panel.current?.scrollIntoView({ block: "nearest" });
  }, [review.asks, answered]);

  const pages = review.held?.answer.pages.length ?? 0;
  const count = !review.held
    ? ""
    : rows.length === 0
      ? formatCount("export.reviewNone", pages)
      : formatCount("export.reviewCount", rows.length);
  const state = review.checking
    ? t("export.reviewChecking")
    : missing
      ? review.held ? t("export.reviewOldBecause", { reason: missing }) : missing
    : review.held && !review.current
      ? t("export.reviewOld")
      // An editor does not hear about each change in a page set.
      : review.held && set ? t("export.reviewAt", { time: formatTime(review.held.at) }) : "";

  const groups: { key: string; heading: string; rows: ReviewRow[] }[] = [];
  for (const row of shown) {
    const key = row.page ? `${row.page.project}\n${row.page.pageId}` : "";
    if (groups.at(-1)?.key !== key) {
      const page = row.page && formatNumber(row.page.number);
      groups.push({
        key,
        heading: !row.page || !page
          ? t("export.reviewAllPages")
          : set ? t("export.reviewPageOf", { page, project: row.page.project }) : t("pages.pageName", { index: page }),
        rows: [],
      });
    }
    groups.at(-1)!.rows.push(row);
  }

  function button(row: ReviewRow) {
    const action = rowAction(row, project);
    if (action === null) return null;
    if (action === "other") return <Text size="xs" c="dimmed">{t("export.reviewOther", { project: row.page!.project })}</Text>;
    return <Button type="button" size="compact-xs" variant="default" aria-describedby={`review-${rows.indexOf(row)}`}
      onClick={(event) => { if (event.detail < 2) onShow(row); }}
      // A key that is still down would act on the canvas after the jump.
      onKeyDown={(event: KeyboardEvent) => {
        if (event.key !== "Enter") return;
        event.preventDefault();
        if (!event.repeat) pressed.current = row.key;
      }}
      onKeyUp={(event: KeyboardEvent) => {
        if (event.key !== "Enter" || pressed.current !== row.key) return;
        pressed.current = null;
        onShow(row);
      }}>{t(action === "layer" ? "export.reviewShowLayer" : action === "canvas" ? "export.reviewCanvas" : "export.reviewShowPage")}</Button>;
  }

  return <Paper id="export-review" ref={panel} component="section" aria-labelledby="export-review-title" withBorder p="sm"
    data-current={review.current} data-checking={review.checking}>
    <Stack gap="xs">
      <Group justify="space-between" gap="sm">
        <Text id="export-review-title" component="h3" ref={title} tabIndex={-1} size="sm" fw={600}>{t("export.reviewTitle")}</Text>
        <Text id="export-review-state" size="xs">{state}</Text>
      </Group>
      <Text id="export-review-count" size="sm" aria-live="polite" data-count={rows.length}>{count}</Text>
      {review.failure ? <Text id="export-review-error" role="alert" size="sm" c="red">{review.failure}</Text> : null}
      {rows.length > 0
        ? <div id="export-review-list" ref={area} onFocus={(event) => { last.current = event.target; }}
            onBlur={(event) => { if (event.relatedTarget) last.current = null; }}>
            {groups.map((group) => <section key={group.key}>
              <Text component="h4" size="xs" fw={600} c="dimmed">{group.heading}</Text>
              <ul>
                {group.rows.map((row) => <li key={row.key} tabIndex={-1} data-review-row={row.key} data-code={row.code}
                  data-page={row.page?.number ?? ""} data-project={row.page?.project ?? ""} data-layer={row.layerId ?? ""}>
                  <div id={`review-${rows.indexOf(row)}`}>
                    {row.refused ? <Badge size="xs" color="red" variant="light">{t("export.reviewRefused")}</Badge> : null}
                    <Text size="sm">{row.text}</Text>
                    {row.engine ? <Text size="xs" c="dimmed" lang="en">{row.engine}</Text> : null}
                  </div>
                  {button(row)}
                </li>)}
              </ul>
            </section>)}
            {rows.length > shown.length
              ? <Button id="export-review-more" type="button" size="compact-sm" variant="default" onClick={() => {
                  next.current = rows[limit]?.key ?? null;
                  setLimit(limit + ROWS);
                }}>{t("export.reviewMore", { count: formatNumber(rows.length - shown.length) })}</Button>
              : null}
          </div>
        : null}
    </Stack>
  </Paper>;
}
