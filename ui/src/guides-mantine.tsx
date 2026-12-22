// The guides of the page as a list: the way to set a guide by keyboard, to
// give it a fraction, and to reach a guide that a smaller page left outside.

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ActionIcon, Button, Group, SegmentedControl, Stack, Text, TextInput } from "@mantine/core";
import { guidesOf, onPage, typedPosition, unreadableGuides, GuideProblem, MAX_GUIDES, type Guide, type GuideAxis, type GuideEdit } from "./guides.js";
import { formatNumber, t } from "./i18n.js";
import { mountMantinePortal, useLocaleRevision } from "./mantine-root.js";

export interface GuideView {
  /** The page. Typed text never goes from one page to another. */
  page: string;
  canvas: { width: number; height: number; guides?: unknown };
}

let view: GuideView | null = null;
const listeners = new Set<() => void>();
/** Shows the guides of the page as they are now. Typed text and the focus stay. */
export function showGuides(next: GuideView | null): void {
  view = next;
  for (const listener of listeners) listener();
}
function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function guideProblemMessage(problem: GuideProblem): string {
  switch (problem.fault) {
    case "duplicate": return t("guides.duplicate");
    case "outside": return t("guides.outside", { size: formatNumber(problem.size) });
    case "tooMany": return t("guides.tooMany", { limit: formatNumber(MAX_GUIDES) });
    case "gone": return t("guides.gone");
    case "unreadable": return t("guides.unreadable");
  }
}

/** Makes one edit. A string says why it cannot be made. */
type Edit = (edit: GuideEdit) => string | null;

const axisName = (axis: GuideAxis): string => t(axis === "vertical" ? "guides.vertical" : "guides.horizontal");

function GuideRow({ guide, outside, name, edit, after }: {
  guide: Guide; outside: boolean; name: string; edit: Edit; after: (next: Guide | null) => void;
}) {
  const [text, setText] = useState(String(guide.position));
  const [error, setError] = useState<string | null>(null);
  // The row goes when its edit is made. The blur of that must not send it again.
  const done = useRef(false);
  const commit = (typed: string, enter: boolean): void => {
    if (done.current) return;
    const position = typedPosition(typed);
    if (position === null) return setError(t("guides.notANumber"));
    if (position === guide.position) {
      setText(String(guide.position));
      return setError(null);
    }
    const problem = edit({ kind: "move", guide, position });
    if (problem) return setError(problem);
    done.current = true;
    if (enter) after({ ...guide, position });
  };
  const label = t("guides.position", { axis: axisName(guide.axis) });
  return <Group gap="xs" wrap="nowrap" align="flex-start" className="guide-row" data-guide={name} data-axis={guide.axis}>
    <Text component="span" size="xs" className="guide-axis">{axisName(guide.axis)}</Text>
    <TextInput size="xs" className="guide-position" inputMode="decimal" autoComplete="off" value={text}
      aria-label={label} error={error} description={outside ? t("guides.outsidePage") : undefined}
      onChange={(event) => { setText(event.currentTarget.value); setError(null); }}
      onBlur={(event) => commit(event.currentTarget.value, false)}
      onKeyDown={(event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          commit(event.currentTarget.value, true);
        } else if (event.key === "Escape") {
          event.preventDefault();
          event.stopPropagation();
          setText(String(guide.position));
          setError(null);
        }
      }} />
    <ActionIcon type="button" size={30} variant="subtle" color="gray" className="guide-remove"
      title={t("guides.remove")} aria-label={t("guides.removeOne", { axis: axisName(guide.axis), position: formatNumber(guide.position) })}
      onClick={() => {
        done.current = true;
        const problem = edit({ kind: "remove", guide });
        if (problem) { done.current = false; setError(problem); }
        else after(null);
      }}><i className="ph ph-trash" aria-hidden="true" /></ActionIcon>
  </Group>;
}

function AddGuide({ edit }: { edit: Edit }) {
  const [axis, setAxis] = useState<GuideAxis>("vertical");
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);
  return <form className="guide-add" onSubmit={(event) => {
    event.preventDefault();
    const position = typedPosition(text);
    const problem = position === null ? t("guides.notANumber") : edit({ kind: "add", axis, position });
    setError(problem);
    if (!problem) setText("");
  }}>
    <SegmentedControl id="guide-axis" size="xs" fullWidth value={axis} aria-label={t("guides.direction")}
      onChange={(value) => { setAxis(value === "horizontal" ? "horizontal" : "vertical"); setError(null); }}
      data={[{ value: "vertical", label: t("guides.vertical") }, { value: "horizontal", label: t("guides.horizontal") }]} />
    <TextInput id="guide-new-position" size="xs" inputMode="decimal" autoComplete="off"
      aria-label={t("guides.newPosition")} placeholder={t(axis === "vertical" ? "guides.fromLeft" : "guides.fromTop")}
      value={text} error={error} onChange={(event) => { setText(event.currentTarget.value); setError(null); }} />
    <Button id="guide-add" type="submit" size="xs" variant="default" fullWidth>{t("guides.add")}</Button>
  </form>;
}

function GuidePanel({ edit }: { edit: Edit }) {
  useLocaleRevision();
  const now = useSyncExternalStore(subscribe, () => view);
  const root = useRef<HTMLDivElement>(null);
  /** Where the focus goes after Enter or a removal: the row leaves the page then. */
  const focus = useRef<{ row: string } | { index: number } | null>(null);
  useEffect(() => {
    const wanted = focus.current;
    if (!wanted || !root.current) return;
    focus.current = null;
    const rows = [...root.current.querySelectorAll<HTMLElement>(".guide-row")];
    const row = "row" in wanted ? rows.find((one) => one.dataset["guide"] === wanted.row) : rows[Math.min(wanted.index, rows.length - 1)];
    const next = row?.querySelector<HTMLElement>("row" in wanted ? "input" : ".guide-remove");
    (next ?? root.current.querySelector<HTMLElement>("#guide-new-position"))?.focus();
  });
  if (!now) return null;
  const { canvas } = now;
  const guides = guidesOf(canvas);
  const seen = new Map<string, number>();
  const rows = [...guides]
    .sort((left, right) => left.axis === right.axis ? left.position - right.position : left.axis === "vertical" ? -1 : 1)
    .map((guide) => {
      const place = `${guide.axis}:${guide.position}`;
      const count = seen.get(place) ?? 0;
      seen.set(place, count + 1);
      return { guide, name: `${place}:${count}` };
    });
  const unreadable = unreadableGuides(canvas);
  return <Stack ref={root} gap="xs" id="guides-panel" key={now.page}>
    <Text size="xs" c="dimmed">{t("guides.hint")}</Text>
    {unreadable
      ? <Text size="xs" role="status">{t("guides.unreadable")}</Text>
      : <AddGuide edit={edit} />}
    {rows.length > 0 && <div role="group" aria-label={t("guides.section")} className="guide-list">
      {rows.map(({ guide, name }, index) => <GuideRow key={name} name={name} guide={guide} outside={!onPage(canvas, guide)} edit={edit}
        after={(next) => { focus.current = next ? { row: `${next.axis}:${next.position}:0` } : { index }; }} />)}
    </div>}
    {(rows.length > 0 || unreadable) && <Button id="guides-clear" type="button" size="xs" variant="subtle"
      onClick={() => { edit({ kind: "clear", guides }); focus.current = { index: 0 }; }}>{t("guides.clear")}</Button>}
  </Stack>;
}

export function mountGuidePanel(target: HTMLElement, edit: Edit): () => void {
  return mountMantinePortal("guide-panel", target, <GuidePanel edit={edit} />);
}
