import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { Button, Flex, Modal, Stack, Text } from "@mantine/core";
import { t } from "./i18n.js";
import { mountMantinePortal, useLocaleRevision } from "./mantine-root.js";
import { guardPresses, closeOnce, useOffer } from "./offers.js";
import type { Direction } from "./steps.js";
import { giveKeyboard } from "./used-button.js";

/** One step, in words. A function, so a new language draws it again. */
export interface StepText { change: string; page: string; by: string }

interface Question {
  direction: Direction;
  project: string;
  /** The step that the person sees and confirms. */
  transaction: string;
  text(): StepText;
  /** Another step took the place of the one that was shown. */
  changed: boolean;
  confirm(): void;
}

interface Asked extends Question { number: number }
/** `own`: the person closes the question. */
interface Controller { show?(question: Asked | null, own?: boolean): void; closed?(): void }

function StepQuestionView({ controller }: { controller: Controller }) {
  useLocaleRevision();
  // The text stays while the dialog closes.
  const [question, setQuestion] = useState<Asked | null>(null);
  const [opened, setOpened] = useState(false);
  const cancel = useRef<HTMLButtonElement>(null);
  const closing = useRef(false);
  const close = useCallback(() => { controller.closed?.(); closing.current = true; setOpened(false); }, [controller]);
  // What had the keyboard before the question gets it back. It can be gone or
  // off by then, and a key for the page needs the canvas.
  const before = useRef<Element | null>(null);
  useLayoutEffect(() => {
    if (!opened) return;
    return () => {
      const now = document.activeElement;
      if (now && now !== document.body && !now.closest("#step-question")) return;
      for (const to of [before.current, document.getElementById("canvas")]) {
        if (!(to instanceof HTMLElement) || to === document.body) continue;
        giveKeyboard(to, { preventScroll: true });
        if (document.activeElement === to) return;
      }
    };
  }, [opened]);
  controller.show = (next, own = false) => {
    closing.current = own;
    if (next && !opened) before.current = document.activeElement;
    if (next) setQuestion(next);
    setOpened(next !== null);
  };
  // The step that the answer takes.
  useOffer(opened && question ? JSON.stringify([question.number, question.project, question.direction, question.transaction]) : null, closing);
  const undoing = question?.direction !== "redo";
  const text = question?.text();
  return (
    <Modal
      id="step-question"
      data-state={opened ? "open" : "closed"}
      opened={opened}
      onClose={close}
      title={t(undoing ? "steps.undoTitle" : "steps.redoTitle")}
      centered
      size="min(30rem, calc(100vw - 2rem))"
      padding="lg"
      closeOnClickOutside={false}
      returnFocus={false}
      transitionProps={{ duration: 0 }}
      closeButtonProps={closeOnce()}
    >
      {question && text && (
        // A new step gets new buttons: a press on an old one does not reach it.
        <Stack key={question.transaction} gap="md" data-step={question.transaction}
          onKeyDownCapture={(event) => {
            // A key that is still down is not an answer to this question.
            if (event.repeat && (event.key === "Enter" || event.key === " ")) event.preventDefault();
          }}>
          <Text size="sm" role={question.changed ? "alert" : undefined}>
            {t(question.changed ? "steps.changed" : undoing ? "steps.undoLead" : "steps.redoLead")}
          </Text>
          <dl className="step-facts">
            <dt>{t("steps.change")}</dt><dd data-fact="change"><bdi>{text.change}</bdi></dd>
            <dt>{t("steps.page")}</dt><dd data-fact="page">{text.page}</dd>
            <dt>{t("steps.by")}</dt><dd data-fact="by"><bdi>{text.by}</bdi></dd>
          </dl>
          <Flex justify="flex-end" gap="sm" wrap="wrap">
            <Button ref={cancel} type="button" variant="default" data-autofocus data-step-cancel data-once onClick={close}>
              {t("common.cancel")}
            </Button>
            <Button type="button" data-step-confirm data-once onClick={() => { close(); question.confirm(); }}>
              {t(undoing ? "steps.undoThis" : "steps.redoThis")}
            </Button>
          </Flex>
        </Stack>
      )}
    </Modal>
  );
}

export interface StepQuestion {
  /** Shows a step. It never waits: `confirm` runs when the person says yes. */
  ask(question: Omit<Question, "changed"> & { changed?: boolean }): void;
  isOpen(): boolean;
  /** How many questions there were, to know a press from before the last one. */
  count(): number;
  /** Closes the question of a project, or any question. */
  close(project?: string): void;
}

/** Closes the question, when there is one. */
let escape = (): boolean => false;

// The question can open above another dialog, which listens for Escape too. One
// Escape closes one dialog. So this listener starts with the module: each dialog
// adds its own later, when it mounts.
if (typeof window !== "undefined") window.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || event.isComposing || !escape()) return;
  event.preventDefault();
  event.stopImmediatePropagation();
}, true);

export function mountStepQuestion(): StepQuestion {
  const root = window.document.createElement("div");
  root.dataset["island"] = "step-question";
  window.document.body.append(root);
  const controller: Controller = {};
  mountMantinePortal("step-question", root, <StepQuestionView controller={controller} />);
  let asked = 0;
  let current: Question | null = null;
  controller.closed = () => { current = null; };
  guardPresses();
  escape = () => {
    if (!current) return false;
    current = null;
    controller.show?.(null, true);
    return true;
  };
  return {
    ask(question) {
      asked++;
      const next = { ...question, changed: question.changed ?? false, number: asked };
      current = next;
      controller.show?.(next);
    },
    isOpen: () => current !== null,
    count: () => asked,
    close(project) {
      if (!current || (project !== undefined && current.project !== project)) return;
      current = null;
      controller.show?.(null);
    },
  };
}
