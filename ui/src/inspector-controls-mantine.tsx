import { useEffect, useRef, useState, type ChangeEvent, type KeyboardEvent } from "react";
import { Button, Checkbox, NativeSelect, Textarea, TextInput, Tooltip } from "@mantine/core";
import { mountMantinePortal, useLocaleRevision } from "./mantine-root.js";
import { startScrub, type ScrubRange } from "./scrub.js";
import { t } from "./i18n.js";
import { editWaits } from "./waiting-edits.js";

export type InspectorLabel = string | (() => string);
const labelText = (label: InspectorLabel): string => typeof label === "function" ? label() : label;

export interface InspectorFieldProps {
  id: string;
  label: InspectorLabel;
  title?: InspectorLabel;
  value: string;
  type?: "text" | "number" | "textarea";
  className?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  disabled?: boolean;
  min?: number;
  max?: number;
  step?: number | string;
  scrub?: ScrubRange;
  list?: string;
  rows?: number;
  maxLength?: number;
  placeholder?: string;
  options?: readonly { value: string; label: InspectorLabel }[];
  onMount?(element: HTMLElement): void;
  onCommit(value: string): void;
}

/** A field in one of these is a draft. The button of the form sends it. */
const DRAFTS = "form, .slot-row";

function InspectorField(props: InspectorFieldProps) {
  useLocaleRevision();
  const label = labelText(props.label);
  const title = props.title === undefined ? undefined : labelText(props.title);
  // The person typed, and the text did not go out yet. The field keeps no value
  // to compare with: the edit compares with the page when it is written.
  // React gives no `onChange` for an input that leaves the text the same. See
  // `waiting-edits.ts`.
  const typed = useRef(false);
  const noteInput = () => { if (editWaits()) typed.current = true; };
  const field = useRef<HTMLInputElement | null>(null);
  const cancelScrub = useRef<(() => void) | null>(null);
  useEffect(() => () => cancelScrub.current?.(), []);
  const shown = useRef(props.value);
  const commit = (value: string) => {
    typed.current = false;
    shown.current = value;
    props.onCommit(value);
  };
  /** A number field without a number, for example an empty one, has nothing to
   * save: it shows its value again. In a form, empty can mean "none". */
  const end = (input: HTMLInputElement | HTMLTextAreaElement) => {
    if (!typed.current) return;
    if (props.type !== "number" || input.value !== "" || input.closest(DRAFTS)) return commit(input.value);
    typed.current = false;
    input.value = shown.current;
  };
  /** Escape takes back what the person typed. The button of a form has its own draft. */
  const back = (event: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (event.key !== "Escape" || !typed.current || event.nativeEvent.isComposing || event.currentTarget.closest(DRAFTS)) return;
    typed.current = false;
    event.currentTarget.value = shown.current;
  };
  const input = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    typed.current = true;
    if (event.nativeEvent.type === "change") end(event.currentTarget);
  };
  if (props.options) {
    return <NativeSelect ref={(element) => { if (element) props.onMount?.(element); }} id={props.id} label={label} aria-label={label} title={title} size={props.size}
      defaultValue={props.value} disabled={props.disabled} data={props.options.map((option) => ({ value: option.value, label: labelText(option.label) }))}
      classNames={props.className ? { input: props.className } : undefined}
      onChange={(event) => commit(event.currentTarget.value)} />;
  }
  if (props.type === "textarea") {
    return <Textarea ref={(element) => { if (element) props.onMount?.(element); }} id={props.id} data-inspector-field label={label} aria-label={label} title={title} size={props.size}
      defaultValue={props.value} disabled={props.disabled} rows={props.rows} maxLength={props.maxLength}
      placeholder={props.placeholder}
      classNames={props.className ? { input: props.className } : undefined}
      onInput={noteInput}
      onChange={input}
      onBlur={(event) => end(event.currentTarget)}
      onKeyDown={(event) => {
        back(event);
        if (event.key !== "Enter" || !(event.ctrlKey || event.metaKey)) return;
        event.preventDefault();
        end(event.currentTarget);
      }} />;
  }
  const caption = props.scrub && !props.disabled ? <span className="scrub-label" data-scrub={props.id}
    title={t("properties.scrub")} onPointerDown={(event) => {
      if (!field.current || !props.scrub) return;
      cancelScrub.current?.();
      cancelScrub.current = startScrub(event.nativeEvent, event.currentTarget, field.current, props.scrub, commit);
    }}>{label}</span> : label;
  return <TextInput ref={(element) => { field.current = element; if (element) props.onMount?.(element); }} id={props.id} data-inspector-field label={caption} aria-label={label} title={title} size={props.size}
    type={props.type ?? "text"} defaultValue={props.value} disabled={props.disabled}
    min={props.min} max={props.max} step={props.step} list={props.list}
    classNames={props.className ? { input: props.className } : undefined}
    onInput={noteInput}
    onChange={input}
    onBlur={(event) => end(event.currentTarget)}
    onKeyDown={(event) => {
      back(event);
      if (event.key !== "Enter") return;
      event.preventDefault();
      end(event.currentTarget);
    }} />;
}

export interface InspectorButtonProps {
  id: string;
  label: InspectorLabel;
  title?: InspectorLabel;
  type?: "button" | "submit" | "reset";
  icon?: string;
  iconOnly?: boolean;
  /** Show the label in a Mantine tooltip. Use it for a button that can hide its label. */
  tooltip?: boolean;
  className?: string;
  variant?: "default" | "filled" | "light" | "subtle" | "outline";
  color?: string;
  disabled?: boolean;
  onMount?(button: HTMLButtonElement): void;
  onClick(): void;
}

function InspectorButton(props: InspectorButtonProps) {
  useLocaleRevision();
  const label = labelText(props.label);
  const title = props.title === undefined ? undefined : labelText(props.title);
  const button = <Button ref={(button) => { if (button) props.onMount?.(button); }} id={props.id} type={props.type ?? "button"} className={props.className}
    variant={props.variant ?? "default"} color={props.color} disabled={props.disabled}
    title={title} aria-label={label} leftSection={props.icon ? <i className={`ph ${props.icon}`} aria-hidden="true" /> : undefined}
    onClick={props.onClick}><span className={props.iconOnly ? "sr-only" : "toolbar-label"}>{label}</span></Button>;
  return props.tooltip ? <Tooltip label={label} openDelay={350} position="bottom" withArrow>{button}</Tooltip> : button;
}

let controlId = 0;

export interface InspectorCheckboxProps {
  id: string;
  label: InspectorLabel;
  checked: boolean;
  disabled?: boolean;
  className?: string;
  onChange(checked: boolean): void;
}

function InspectorCheckbox(props: InspectorCheckboxProps) {
  useLocaleRevision();
  const [checked, setChecked] = useState(props.checked);
  useEffect(() => { setChecked(props.checked); }, [props.checked]);
  return <Checkbox id={props.id} label={labelText(props.label)} checked={checked}
    disabled={props.disabled} classNames={props.className ? { input: props.className } : undefined}
    onChange={(event) => { setChecked(event.currentTarget.checked); props.onChange(event.currentTarget.checked); }} />;
}

/** Mount a checkbox through the shared root. The controller owns its operation. */
export function mountInspectorCheckbox(target: HTMLElement, props: InspectorCheckboxProps): () => void {
  return mountMantinePortal(`inspector-checkbox-${++controlId}`, target, <InspectorCheckbox {...props} />);
}

/** Mount a field through the shared root. The controller handles each committed value. */
export function mountInspectorField(target: HTMLElement, props: InspectorFieldProps): () => void {
  return mountMantinePortal(`inspector-field-${++controlId}`, target, <InspectorField {...props} />);
}

/** Mount an action through the shared root. The controller owns its operation. */
export function mountInspectorButton(target: HTMLElement, props: InspectorButtonProps): () => void {
  return mountMantinePortal(`inspector-button-${++controlId}`, target, <InspectorButton {...props} />);
}
