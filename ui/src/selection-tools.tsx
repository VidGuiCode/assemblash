import { ActionIcon, Tooltip } from "@mantine/core";
import { t, type MessageKey } from "./i18n.js";
import { mountMantinePortal, useLocaleRevision } from "./mantine-root.js";
import type { ContextMenuItem } from "./context-menu-mantine.js";

/** What can start a press: the main button of a pointer, or Space. */
export type PressEvent = PointerEvent | KeyboardEvent;
type Action = Extract<ContextMenuItem, { kind: "item" }>;
const order: MessageKey[] = ["context.duplicate", "context.lock", "context.unlock", "context.bringForward", "context.sendBackward", "context.delete"];

function SelectionTools({ commands, protectedLayer, press, clicked }: { commands: Action[]; protectedLayer: boolean; press(event: PressEvent): void; clicked(event: MouseEvent): void }) {
  useLocaleRevision();
  return <div role="group" aria-label={t("editor.selectionTools")} className="selection-tools float-surface"
    // Here and not on the buttons: a tooltip replaces the pointer handler of its button.
    onPointerDown={(event) => press(event.nativeEvent)} onKeyDown={(event) => press(event.nativeEvent)}>
    {commands.map((command) => {
      const shield = protectedLayer && (command.key === "context.lock" || command.key === "context.unlock");
      const label = t(shield ? "layers.protectedMark" : command.key);
      return <Tooltip key={command.key} label={label} openDelay={350} withArrow>
        <ActionIcon size={30} variant="subtle" color={command.key === "context.delete" ? "red" : "gray"}
          aria-label={label} data-selection-action={command.key} disabled={command.disabled}
          onClick={(event) => { command.run(); clicked(event.nativeEvent); }}>
          <i className={`ph ${shield ? "ph-shield-check" : command.icon}`} aria-hidden="true" />
        </ActionIcon>
      </Tooltip>;
    })}
  </div>;
}

/** Place the tools in the free viewport, outside the handles and the rotation grip.
 * The strip is a sibling of the stage so a zoom never scales its buttons. */
export function selectionTools(target: HTMLElement, viewport: HTMLElement, insets: () => {
  left: number; top: number; right: number; bottom: number;
}, onRelease: () => void) {
  let frame = 0;
  // From the press to the click the strip keeps its place and its commands, so
  // the command is for the layers that the person pressed it for.
  // Only the pointer or the key that started the press ends it.
  let holder: PressEvent | null = null;
  let ending = 0;
  const release = () => {
    window.clearTimeout(ending);
    ending = 0;
    if (!holder) return;
    holder = null;
    onRelease();
    reposition();
  };
  const press = (event: PressEvent) => {
    if (event instanceof KeyboardEvent ? event.key !== " " : event.button !== 0) return;
    // A second pointer or key changes nothing, until the first one is up.
    if (holder && !ending) return;
    window.clearTimeout(ending);
    ending = 0;
    holder = event;
  };
  const isHolder = (event: Event) => {
    if (holder instanceof KeyboardEvent) return event instanceof KeyboardEvent && (event.key === holder.key || (event.code !== "" && event.code === holder.code));
    return holder !== null && event instanceof PointerEvent && event.pointerId === holder.pointerId;
  };
  // The click comes after the release; for a finger it can come a little later.
  const ends = (event: Event) => {
    if (!isHolder(event)) return;
    window.clearTimeout(ending);
    ending = window.setTimeout(release, event instanceof PointerEvent && event.pointerType !== "mouse" ? 350 : 0);
  };
  for (const type of ["pointerup", "pointercancel", "keyup"]) window.addEventListener(type, ends, true);
  // Not in the capture phase: there it is also the blur of each element.
  window.addEventListener("blur", release);
  window.addEventListener("pagehide", release);
  /** A click ends the press that made it. The keyboard makes a click without a count. */
  const clicked = (event: MouseEvent) => {
    if (holder instanceof KeyboardEvent ? event.detail === 0 : event instanceof PointerEvent ? isHolder(event) : event.detail > 0) release();
  };
  const place = () => {
    frame = 0;
    target.style.pointerEvents = "";
    const box = viewport.querySelector(".handle-box")?.getBoundingClientRect();
    const strip = target.firstElementChild;
    if (!box || !strip) { target.hidden = true; return; }
    target.hidden = false;
    const view = viewport.getBoundingClientRect();
    const padding = insets();
    const left = view.left + padding.left;
    const right = view.left + viewport.clientWidth - padding.right;
    const top = view.top + padding.top;
    const bottom = view.top + viewport.clientHeight - padding.bottom;
    const { width, height } = strip.getBoundingClientRect();
    const above = box.top - height - 46;
    const below = box.bottom + 14;
    const y = above >= top ? above : below;
    if (box.right <= left || box.left >= right || box.bottom <= top || box.top >= bottom ||
        width > right - left || y + height > bottom) {
      target.hidden = true;
      return;
    }
    const x = Math.max(left, Math.min(right - width, (box.left + box.right - width) / 2));
    target.style.left = `${Math.round(x - view.left)}px`;
    target.style.top = `${Math.round(y - view.top)}px`;
  };
  const reposition = () => {
    if (holder || frame || !target.firstElementChild) return;
    // Until the next frame the strip is at its old place, and the layer can be
    // below it already. A quick press there is for the layer.
    target.style.pointerEvents = "none";
    frame = requestAnimationFrame(place);
  };
  viewport.addEventListener("scroll", reposition, { passive: true });
  window.addEventListener("resize", reposition);
  let destroy: (() => void) | undefined;
  return {
    reposition,
    // Other buttons for the same selection share the press.
    press,
    clicked,
    pressed: () => holder !== null,
    set(items: ContextMenuItem[], protectedLayer: boolean) {
      if (!items.length) {
        target.hidden = true;
        destroy?.();
        destroy = undefined;
        return;
      }
      const actions = items.filter((item): item is Action => item.kind === "item" && order.includes(item.key));
      actions.sort((a, b) => order.indexOf(a.key) - order.indexOf(b.key));
      destroy = mountMantinePortal("selection-tools", target, <SelectionTools commands={actions} protectedLayer={protectedLayer} press={press} clicked={clicked} />);
      reposition();
    },
  };
}
