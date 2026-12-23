import { ActionIcon, Tooltip } from "@mantine/core";
import { t, type MessageKey } from "./i18n.js";
import { mountMantinePortal, useLocaleRevision } from "./mantine-root.js";
import type { ContextMenuItem } from "./context-menu-mantine.js";

/** The presses on the buttons for the selection, see `buttonPresses`. */
export interface Presses {
  down(event: PointerEvent | KeyboardEvent): void;
  click(event: MouseEvent): void;
  held(): boolean;
}
type Action = Extract<ContextMenuItem, { kind: "item" }>;
const order: MessageKey[] = ["context.duplicate", "context.lock", "context.unlock", "context.bringForward", "context.sendBackward", "context.delete"];

function SelectionTools({ commands, protectedLayer, presses }: { commands: Action[]; protectedLayer: boolean; presses: Presses }) {
  useLocaleRevision();
  return <div role="group" aria-label={t("editor.selectionTools")} className="selection-tools float-surface"
    // Here and not on the buttons: a tooltip replaces the pointer handler of its button.
    onPointerDown={(event) => presses.down(event.nativeEvent)} onKeyDown={(event) => presses.down(event.nativeEvent)}>
    {commands.map((command) => {
      const shield = protectedLayer && (command.key === "context.lock" || command.key === "context.unlock");
      const label = t(shield ? "layers.protectedMark" : command.key);
      return <Tooltip key={command.key} label={label} openDelay={350} withArrow>
        <ActionIcon size={30} variant="subtle" color={command.key === "context.delete" ? "red" : "gray"}
          aria-label={label} data-selection-action={command.key} data-once={command.key === "context.delete" ? "" : undefined} disabled={command.disabled}
          onClick={(event) => presses.click(event.nativeEvent)}>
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
}, presses: Presses) {
  let frame = 0;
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
    if (presses.held() || frame || !target.firstElementChild) return;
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
    set(items: ContextMenuItem[], protectedLayer: boolean) {
      if (!items.length) {
        target.hidden = true;
        destroy?.();
        destroy = undefined;
        return;
      }
      const actions = items.filter((item): item is Action => item.kind === "item" && order.includes(item.key));
      actions.sort((a, b) => order.indexOf(a.key) - order.indexOf(b.key));
      destroy = mountMantinePortal("selection-tools", target, <SelectionTools commands={actions} protectedLayer={protectedLayer} presses={presses} />);
      reposition();
    },
  };
}
