import { createEffect, createSignal, flush, onCleanup } from "solid-js";
import { Mascot } from "./Mascot";

export type AppLogoAnimation = "none" | "blink" | "look-around";
export type AppLogoVariant = "production" | "dev" | "preview";

export interface AppLogoProps {
  variant: AppLogoVariant;
  animation?: AppLogoAnimation;
  interactive?: boolean;
  pointerArea?: HTMLElement | undefined;
  class?: string;
}

const BLINK_PERIOD = 4_800;
const BLINK_DURATION = 192;
const FIRST_BLINK_DELAY = 2_112;

export function AppLogo(props: AppLogoProps) {
  const [clickReaction, setClickReaction] = createSignal(false);
  const [easterEgg, setEasterEgg] = createSignal(false);
  const [blinking, setBlinking] = createSignal(false);
  const className = () => ["app-logo", props.class].filter(Boolean).join(" ");
  const animation = () => props.animation ?? "none";
  let clickReactionTimer: number | undefined;
  let easterEggTimer: number | undefined;
  let logoElement: HTMLSpanElement | HTMLButtonElement | undefined;
  let rapidClicks: number[] = [];

  function shouldReduceMotion(): boolean {
    return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  }

  function triggerClickReaction(): void {
    if (!props.interactive || shouldReduceMotion()) return;
    window.clearTimeout(clickReactionTimer);
    flush(() => setClickReaction(false));
    void logoElement?.getBoundingClientRect();
    flush(() => setClickReaction(true));
    clickReactionTimer = window.setTimeout(() => setClickReaction(false), 360);
  }

  function registerRapidClick(): void {
    if (!props.interactive || shouldReduceMotion()) return;
    const now = performance.now();
    rapidClicks = [...rapidClicks.filter((time) => now - time < 900), now];
    if (rapidClicks.length < 5) return;

    rapidClicks = [];
    window.clearTimeout(easterEggTimer);
    flush(() => setEasterEgg(false));
    void logoElement?.getBoundingClientRect();
    flush(() => setEasterEgg(true));
    easterEggTimer = window.setTimeout(() => setEasterEgg(false), 1200);
  }

  function handleClick(): void {
    triggerClickReaction();
    registerRapidClick();
  }

  function handleKeyDown(event: KeyboardEvent): void {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    triggerClickReaction();
  }

  createEffect(
    () => props.pointerArea,
    (area) => {
      if (!area) return;
      const handleAreaClick = (event: MouseEvent) => {
        if (event.target instanceof Node && logoElement?.contains(event.target)) return;
        handleClick();
      };
      area.addEventListener("click", handleAreaClick);
      return () => area.removeEventListener("click", handleAreaClick);
    },
  );

  createEffect(
    () => animation() === "blink",
    (blinks) => {
      if (!blinks) return;
      let blinkEndTimer: number | undefined;
      let blinkInterval: number | undefined;
      const blink = () => {
        if (shouldReduceMotion()) return;
        setBlinking(true);
        blinkEndTimer = window.setTimeout(() => setBlinking(false), BLINK_DURATION);
      };
      const firstBlinkTimer = window.setTimeout(() => {
        blink();
        blinkInterval = window.setInterval(blink, BLINK_PERIOD);
      }, FIRST_BLINK_DELAY);
      return () => {
        window.clearTimeout(firstBlinkTimer);
        window.clearInterval(blinkInterval);
        window.clearTimeout(blinkEndTimer);
        setBlinking(false);
      };
    },
  );

  onCleanup(() => {
    globalThis.clearTimeout(clickReactionTimer);
    globalThis.clearTimeout(easterEggTimer);
  });

  if (!props.interactive) {
    return (
      <span
        ref={(element) => (logoElement = element)}
        class={className()}
        data-animation={animation()}
        data-blink={blinking() ? "" : undefined}
        data-variant={props.variant}
        aria-hidden="true"
      >
        <Mascot class="app-logo-mascot" />
      </span>
    );
  }

  return (
    <button
      type="button"
      ref={(element) => (logoElement = element)}
      class={className()}
      data-animation={animation()}
      data-blink={blinking() ? "" : undefined}
      data-click-reaction={clickReaction() ? "bounce" : undefined}
      data-easter-egg={easterEgg() ? "party" : undefined}
      data-interactive="true"
      data-variant={props.variant}
      aria-label="Animate Openbot Infinite logo"
      onClick={handleClick}
      onKeyDown={handleKeyDown}
    >
      <Mascot class="app-logo-mascot" />
    </button>
  );
}
