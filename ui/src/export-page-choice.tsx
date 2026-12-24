// The page choice of the export dialog: current page, selected pages or all
// pages, with thumbnails and a field for a page range.

import { type KeyboardEvent } from "react";
import { Alert, Button, Checkbox, Group, Paper, Stack, Text, TextInput } from "@mantine/core";

import * as api from "./api.js";
import { type ExportPage, type PageScope, type RangeProblem } from "./export-pages.js";
import { formatCount, formatNumber, t } from "./i18n.js";

/** The long edge of a thumbnail in pixels. */
const THUMBNAIL_EDGE = 144;

export interface PageOption {
  id: Exclude<PageScope, "auto">;
  label: string;
  icon: string;
}

export function rangeMessage(problem: RangeProblem, count: number): string {
  switch (problem.kind) {
    case "empty": return t("export.rangeEmpty");
    case "notANumber": return t("export.rangeNotANumber", { value: problem.value || "?" });
    case "reversed": return t("export.rangeReversed", { value: problem.value });
    case "outOfRange": return t("export.rangeOutOfRange", { value: problem.value, count: formatNumber(count) });
  }
}

/** The page list could not be read. An export then could hold other pages than the person expects. */
export function PageListFailure({ text, retry }: { text: string; retry: () => void }) {
  return <Alert id="export-pages-error" color="red" role="alert">
    <Group justify="space-between" gap="sm">
      <Text size="sm">{text}</Text>
      <Button type="button" size="compact-sm" variant="default" onClick={retry}>{t("export.pagesRetry")}</Button>
    </Group>
  </Alert>;
}

export function PageChoice(props: {
  project: string;
  pages: readonly ExportPage[];
  options: readonly PageOption[];
  scope: Exclude<PageScope, "auto">;
  selected: ReadonlySet<string>;
  range: string;
  problem: RangeProblem | null;
  /** What the person must know about the choice. */
  note: string | null;
  choiceStyle: (selected: boolean) => object;
  onKeyDown: (event: KeyboardEvent<HTMLElement>) => void;
  onScope: (scope: Exclude<PageScope, "auto">) => void;
  onToggle: (id: string, checked: boolean) => void;
  onRange: (text: string) => void;
}) {
  const { pages, scope, selected } = props;
  return <Stack gap="xs">
    <Text fw={600}>{t("export.pages")}</Text>
    <Group id="export-pages" role="radiogroup" aria-label={t("export.pages")} grow gap="xs" onKeyDown={props.onKeyDown}>
      {props.options.map((one) => <Paper component="button" type="button" key={one.id} data-pages={one.id} role="radio"
        aria-checked={scope === one.id} withBorder p="xs" style={props.choiceStyle(scope === one.id)}
        onClick={() => props.onScope(one.id)}>
        <Group gap="xs" wrap="nowrap"><i className={`ph ${one.icon}`} aria-hidden="true" /><b>{one.label}</b></Group>
      </Paper>)}
    </Group>
    {props.note ? <Text id="export-pages-note" role="status" size="sm">{props.note}</Text> : null}
    {scope === "selected"
      ? <Stack gap="xs">
          <Group align="flex-end" justify="space-between" gap="sm">
            <TextInput id="export-range" label={t("export.range")} placeholder={`1-${pages.length}`} value={props.range}
              error={props.problem ? rangeMessage(props.problem, pages.length) : null} autoComplete="off"
              onChange={(event) => props.onRange(event.currentTarget.value)} style={{ flex: "1 1 14rem" }} />
            <Text id="export-selected-count" size="sm" aria-live="polite" data-count={selected.size}>
              {formatCount("export.selectedCount", selected.size, { total: formatNumber(pages.length) })}
            </Text>
          </Group>
          <div id="export-page-list" role="group" aria-label={t("export.pagesSelected")} className="export-page-list">
            {pages.map((page) => {
              const label = t("pages.pageName", { index: formatNumber(page.number) });
              const scale = Math.min(1, THUMBNAIL_EDGE / Math.max(page.width, page.height));
              return <label key={page.id} className="export-page" data-page-id={page.id} data-checked={selected.has(page.id)}>
                <span className="export-page-image">
                  <img loading="lazy" decoding="async" alt="" src={api.pngUrl(props.project, page.version, scale, { pageId: page.id, encode: "fast" })} />
                </span>
                <Checkbox size="xs" checked={selected.has(page.id)} label={formatNumber(page.number)} aria-label={label}
                  onChange={(event) => props.onToggle(page.id, event.currentTarget.checked)} />
              </label>;
            })}
          </div>
        </Stack>
      : null}
  </Stack>;
}
