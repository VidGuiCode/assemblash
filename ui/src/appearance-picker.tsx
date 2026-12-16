import { useState } from "react";
import { Button, Paper, Popover, ScrollArea, SimpleGrid, Stack, Text } from "@mantine/core";
import { BLEND_MODES, EFFECT_TYPES } from "./api.js";
import { t } from "./i18n.js";
import { mountMantinePortal, useLocaleRevision } from "./mantine-root.js";

type Effect = typeof EFFECT_TYPES[number];
type Blend = typeof BLEND_MODES[number];
type Options = { disabled: boolean; choose(value: string): void } &
  ({ kind: "blend"; current: string } | { kind: "effects"; current?: never });

// These isolated samples explain the choices. The renderer owns all document previews.
const filters: Record<Effect, string> = {
  brightness: "brightness(1.45)", contrast: "contrast(2)", saturation: "saturate(0.1)", blur: "blur(2px)",
  dropShadow: "drop-shadow(3px 4px 2px #172033aa)", hueRotate: "hue-rotate(135deg)", invert: "invert(1)", grain: "none",
};

function Sample({ blend = "normal", effect }: { blend?: Blend; effect?: Effect }) {
  return <div aria-hidden="true" style={{ width: "100%", height: 38, position: "relative", isolation: "isolate",
    borderRadius: 4, background: "linear-gradient(115deg,#273760 0%,#488bc5 52%,#c9e6d7 100%)",
    filter: effect && effect !== "dropShadow" ? filters[effect] : undefined }}>
    <div style={{ position: "absolute", inset: "10% 18%", borderRadius: "100% 20% 85% 20%",
      background: "linear-gradient(135deg,#ffd25c,#dc3952)", mixBlendMode: blend,
      filter: effect === "dropShadow" ? filters.dropShadow : undefined }} />
    {effect === "grain" && <div style={{ position: "absolute", inset: 0,
      background: "radial-gradient(#fff9 15%, transparent 36%) 0 0/3px 3px, radial-gradient(#0008 12%, transparent 35%) 0 0/5px 5px" }} />}
  </div>;
}

function Picker(props: Options) {
  useLocaleRevision();
  const [opened, setOpened] = useState(false);
  const label = t(props.kind === "blend" ? "blend.preview" : "effects.preview");
  return <Popover opened={opened} onChange={setOpened} width="min(22rem, calc(100vw - 1rem))"
    trapFocus returnFocus withinPortal shadow="md" zIndex={400} position="bottom-end">
    <Popover.Target>
      <Button type="button" size="compact-xs" variant="subtle" disabled={props.disabled} data-picker={props.kind}
        leftSection={<i className="ph ph-squares-four" aria-hidden="true" />} onClick={() => setOpened(!opened)}>{label}</Button>
    </Popover.Target>
    <Popover.Dropdown aria-label={label}>
      <ScrollArea.Autosize mah="min(25rem, 65dvh)">
        {props.kind === "effects" && <Text size="xs" c="dimmed" mb="xs">{t("effects.sampleHint")}</Text>}
        <SimpleGrid cols={3} spacing={4}>
          {(props.kind === "blend" ? BLEND_MODES : EFFECT_TYPES).map((value) => {
            const name = props.kind === "blend" ? t(`blend.${value as Blend}`) : t(`effects.${value as Effect}`);
            return <Paper key={value} component="button" type="button" data-choice={value} withBorder p={6}
              aria-pressed={props.kind === "blend" ? value === props.current : undefined}
              style={{ cursor: "pointer", borderColor: value === props.current ? "var(--color-accent)" : undefined }}
              onClick={() => { setOpened(false); if (value !== props.current) props.choose(value); }}>
              <Stack gap={4}>
                {props.kind === "blend" ? <Sample blend={value as Blend} /> : <Sample effect={value as Effect} />}
                <Text component="span" size="xs" style={{ overflowWrap: "anywhere" }}>{name}</Text>
              </Stack>
            </Paper>;
          })}
        </SimpleGrid>
      </ScrollArea.Autosize>
    </Popover.Dropdown>
  </Popover>;
}

let next = 0;
export function mountAppearancePicker(target: HTMLElement, options: Options): () => void {
  const host = document.createElement("div");
  target.append(host);
  return mountMantinePortal(`appearance-${++next}`, host, <Picker {...options} />);
}
