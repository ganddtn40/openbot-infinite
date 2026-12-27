import { type MascotExpression, mascotSources } from "./mascot-sources";

export interface MascotProps {
  expression?: MascotExpression;
  class?: string;
  label?: string;
}

export function Mascot(props: MascotProps) {
  const sources = () => mascotSources(props.expression ?? "neutral");
  const className = () => ["openbot-mascot", props.class].filter(Boolean).join(" ");
  const label = () => props.label;
  return (
    <span class={className()} role="img" aria-label={label()} aria-hidden={label() ? undefined : "true"}>
      <img class="openbot-mascot-image" data-theme="dark" src={sources().dark} alt="" draggable={false} />
      <img class="openbot-mascot-image" data-theme="light" src={sources().light} alt="" draggable={false} />
    </span>
  );
}
