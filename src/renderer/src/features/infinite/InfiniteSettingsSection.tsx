import type {
  InfiniteEngineOptions,
  InfiniteOptionsPatch,
  InfiniteStatus,
  InfiniteWarpEngine,
} from "@openbot/contracts/ipc";
import type { AppTextKey } from "@openbot/i18n";
import { Button, Input, Switch, Textarea } from "@openbot/ui";
import { useText } from "@openbot/ui/text";
import { createSignal, createStore, For, Show } from "solid-js";
import { actionToast } from "../../action-toast";
import type { InfiniteApi } from "./infinite-port";

const WARP_ENGINES: readonly InfiniteWarpEngine[] = ["auto", "builtin", "client"];
const ATTEMPTS_MIN = 15;
const ATTEMPTS_MAX = 50;
const ATTEMPTS_DEFAULT = 15;

const WARP_ENGINE_KEYS = {
  auto: "infinite.warpEngine.auto",
  builtin: "infinite.warpEngine.builtin",
  client: "infinite.warpEngine.client",
} as const satisfies Record<InfiniteWarpEngine, AppTextKey>;

interface SettingsDraft {
  auto: boolean;
  autoRoute: boolean;
  country: string;
  custom: string;
  attempts: string;
  rotateUrl: string;
  vpnLocations: string;
  socks: string;
  warpEngine: InfiniteWarpEngine;
  warpStable: boolean;
  failClosed: boolean;
  chainProxiesViaWarp: boolean;
  rotateForever: boolean;
  autoResumeGoal: boolean;
}

type ToggleKey =
  | "auto"
  | "autoRoute"
  | "rotateForever"
  | "autoResumeGoal"
  | "warpStable"
  | "failClosed"
  | "chainProxiesViaWarp";

function draftFrom(options: InfiniteEngineOptions | undefined): SettingsDraft {
  return {
    auto: options?.auto ?? true,
    autoRoute: options?.autoRoute ?? true,
    country: options?.country ?? "",
    custom: options?.custom ?? "",
    attempts: String(options?.attempts ?? ATTEMPTS_DEFAULT),
    rotateUrl: options?.rotateUrl ?? "",
    vpnLocations: options?.vpnLocations ?? "",
    socks: options?.socks ?? "",
    warpEngine: options?.warpEngine ?? "auto",
    warpStable: options?.warpStable ?? false,
    failClosed: options?.failClosed ?? false,
    chainProxiesViaWarp: options?.chainProxiesViaWarp ?? false,
    rotateForever: options?.rotateForever ?? false,
    autoResumeGoal: options?.autoResumeGoal ?? false,
  };
}

interface InfiniteSettingsSectionProps {
  api: InfiniteApi;
  snapshot: InfiniteStatus | null;
  onChanged: () => void;
}

export function InfiniteSettingsSection(props: InfiniteSettingsSectionProps) {
  const { t, errorMessage } = useText();
  const [draft, setDraft] = createStore<SettingsDraft>(draftFrom(props.snapshot?.options));
  const [busy, setBusy] = createSignal<string | null>(null);
  const isDisabled = () => busy() !== null;
  const engineVariant = (engine: InfiniteWarpEngine) => (draft.warpEngine === engine ? "default" : "ghost");
  const isEngine = (engine: InfiniteWarpEngine) => draft.warpEngine === engine;

  function applyOptions(options: InfiniteEngineOptions): void {
    const next = draftFrom(options);
    setDraft((state) => {
      state.auto = next.auto;
      state.autoRoute = next.autoRoute;
      state.country = next.country;
      state.custom = next.custom;
      state.attempts = next.attempts;
      state.rotateUrl = next.rotateUrl;
      state.vpnLocations = next.vpnLocations;
      state.socks = next.socks;
      state.warpEngine = next.warpEngine;
      state.warpStable = next.warpStable;
      state.failClosed = next.failClosed;
      state.chainProxiesViaWarp = next.chainProxiesViaWarp;
      state.rotateForever = next.rotateForever;
      state.autoResumeGoal = next.autoResumeGoal;
    });
  }

  async function persistToggle(key: ToggleKey, checked: boolean): Promise<void> {
    if (busy() || !props.snapshot) return;
    const previous = props.snapshot.options[key];
    setDraft((state) => {
      state[key] = checked;
    });
    setBusy(key);
    try {
      let next: InfiniteEngineOptions;
      if (key === "autoRoute") {
        next = await props.api.setAutoRoute(checked);
      } else {
        const patch: InfiniteOptionsPatch = {};
        patch[key] = checked;
        next = await props.api.setOptions(patch);
      }
      setDraft((state) => {
        state[key] = next[key];
      });
      props.onChanged();
    } catch (caught) {
      setDraft((state) => {
        state[key] = previous;
      });
      actionToast.error(errorMessage(caught, t("infinite.actionFailed")));
    } finally {
      setBusy(null);
    }
  }

  async function persistWarpEngine(engine: InfiniteWarpEngine): Promise<void> {
    if (busy() || !props.snapshot || draft.warpEngine === engine) return;
    const previous = props.snapshot.options.warpEngine;
    setDraft((state) => {
      state.warpEngine = engine;
    });
    setBusy("warpEngine");
    try {
      const next = await props.api.setOptions({ warpEngine: engine });
      setDraft((state) => {
        state.warpEngine = next.warpEngine;
      });
      props.onChanged();
    } catch (caught) {
      setDraft((state) => {
        state.warpEngine = previous;
      });
      actionToast.error(errorMessage(caught, t("infinite.actionFailed")));
    } finally {
      setBusy(null);
    }
  }

  async function save(): Promise<void> {
    if (busy() || !props.snapshot) return;
    const attempts = draft.rotateForever ? props.snapshot.options.attempts : Number.parseInt(draft.attempts, 10);
    if (!draft.rotateForever && (!Number.isInteger(attempts) || attempts < ATTEMPTS_MIN || attempts > ATTEMPTS_MAX)) {
      actionToast.error(t("infinite.actionFailed"));
      return;
    }
    setBusy("save");
    try {
      const next = await props.api.setOptions({
        auto: draft.auto,
        country: draft.country.trim(),
        custom: draft.custom,
        attempts,
        rotateUrl: draft.rotateUrl.trim(),
        vpnLocations: draft.vpnLocations,
        socks: draft.socks,
        warpEngine: draft.warpEngine,
        warpStable: draft.warpStable,
        failClosed: draft.failClosed,
        chainProxiesViaWarp: draft.chainProxiesViaWarp,
        rotateForever: draft.rotateForever,
        autoResumeGoal: draft.autoResumeGoal,
      });
      applyOptions(next);
      actionToast.success(t("infinite.settings.saved"));
      props.onChanged();
    } catch (caught) {
      actionToast.error(errorMessage(caught, t("infinite.actionFailed")));
    } finally {
      setBusy(null);
    }
  }

  async function reset(): Promise<void> {
    if (busy() || !props.snapshot) return;
    setBusy("reset");
    try {
      const next = await props.api.resetDefaults();
      applyOptions(next);
      actionToast.success(t("infinite.settings.reset"));
      props.onChanged();
    } catch (caught) {
      actionToast.error(errorMessage(caught, t("infinite.actionFailed")));
    } finally {
      setBusy(null);
    }
  }

  return (
    <div class="infinite-section">
      <h3 class="infinite-heading">{t("infinite.settings.title")}</h3>
      <Show when={props.snapshot} fallback={<p class="infinite-muted">{t("infinite.loadFailed")}</p>}>
        <div class="infinite-form">
          <div class="infinite-field-row">
            <span>{t("infinite.option.auto")}</span>
            <Switch
              size="sm"
              aria-label={t("infinite.option.auto")}
              checked={draft.auto}
              disabled={isDisabled()}
              onChange={(checked) => void persistToggle("auto", checked)}
            />
          </div>
          <div class="infinite-field-row">
            <span>{t("infinite.option.autoRoute")}</span>
            <Switch
              size="sm"
              aria-label={t("infinite.option.autoRoute")}
              checked={draft.autoRoute}
              disabled={isDisabled()}
              onChange={(checked) => void persistToggle("autoRoute", checked)}
            />
          </div>
          <div class="infinite-field-row">
            <span>{t("infinite.option.autoResumeGoal")}</span>
            <Switch
              size="sm"
              aria-label={t("infinite.option.autoResumeGoal")}
              checked={draft.autoResumeGoal}
              disabled={isDisabled()}
              onChange={(checked) => void persistToggle("autoResumeGoal", checked)}
            />
          </div>
          <div class="infinite-field-row">
            <span>{t("infinite.option.rotateForever")}</span>
            <Switch
              size="sm"
              aria-label={t("infinite.option.rotateForever")}
              checked={draft.rotateForever}
              disabled={isDisabled()}
              onChange={(checked) => void persistToggle("rotateForever", checked)}
            />
          </div>
          <label class="infinite-field">
            <span class="infinite-field-label">{t("infinite.option.attempts")}</span>
            <Input
              type="number"
              min={ATTEMPTS_MIN}
              max={ATTEMPTS_MAX}
              size="sm"
              value={draft.attempts}
              disabled={isDisabled() || draft.rotateForever}
              onValueChange={(value) =>
                setDraft((state) => {
                  state.attempts = value;
                })
              }
            />
          </label>
          <label class="infinite-field">
            <span class="infinite-field-label">{t("infinite.option.country")}</span>
            <Input
              size="sm"
              maxlength={64}
              value={draft.country}
              disabled={isDisabled()}
              onValueChange={(value) =>
                setDraft((state) => {
                  state.country = value;
                })
              }
            />
          </label>
          <label class="infinite-field">
            <span class="infinite-field-label">{t("infinite.option.custom")}</span>
            <Input
              size="sm"
              value={draft.custom}
              disabled={isDisabled()}
              onValueChange={(value) =>
                setDraft((state) => {
                  state.custom = value;
                })
              }
            />
          </label>
          <label class="infinite-field">
            <span class="infinite-field-label">{t("infinite.option.rotateUrl")}</span>
            <Input
              size="sm"
              value={draft.rotateUrl}
              disabled={isDisabled()}
              onValueChange={(value) =>
                setDraft((state) => {
                  state.rotateUrl = value;
                })
              }
            />
          </label>
          <label class="infinite-field">
            <span class="infinite-field-label">{t("infinite.option.vpnLocations")}</span>
            <Input
              size="sm"
              value={draft.vpnLocations}
              disabled={isDisabled()}
              onValueChange={(value) =>
                setDraft((state) => {
                  state.vpnLocations = value;
                })
              }
            />
          </label>
          <label class="infinite-field">
            <span class="infinite-field-label">{t("infinite.option.socks")}</span>
            <Textarea
              rows={3}
              size="sm"
              value={draft.socks}
              disabled={isDisabled()}
              onValueChange={(value) =>
                setDraft((state) => {
                  state.socks = value;
                })
              }
            />
          </label>
          <div class="infinite-field">
            <span class="infinite-field-label">{t("infinite.option.warpEngine")}</span>
            <div class="infinite-chips">
              <For each={WARP_ENGINES}>
                {(engine) => (
                  <Button
                    type="button"
                    size="xs"
                    variant={engineVariant(engine)}
                    aria-pressed={isEngine(engine) ? "true" : "false"}
                    disabled={isDisabled()}
                    onClick={() => void persistWarpEngine(engine)}
                  >
                    {t(WARP_ENGINE_KEYS[engine])}
                  </Button>
                )}
              </For>
            </div>
          </div>
          <div class="infinite-field-row">
            <span>{t("infinite.option.warpStable")}</span>
            <Switch
              size="sm"
              aria-label={t("infinite.option.warpStable")}
              checked={draft.warpStable}
              disabled={isDisabled()}
              onChange={(checked) => void persistToggle("warpStable", checked)}
            />
          </div>
          <div class="infinite-field-row">
            <span>{t("infinite.option.failClosed")}</span>
            <Switch
              size="sm"
              aria-label={t("infinite.option.failClosed")}
              checked={draft.failClosed}
              disabled={isDisabled()}
              onChange={(checked) => void persistToggle("failClosed", checked)}
            />
          </div>
          <div class="infinite-field-row">
            <span>{t("infinite.option.chainProxiesViaWarp")}</span>
            <Switch
              size="sm"
              aria-label={t("infinite.option.chainProxiesViaWarp")}
              checked={draft.chainProxiesViaWarp}
              disabled={isDisabled()}
              onChange={(checked) => void persistToggle("chainProxiesViaWarp", checked)}
            />
          </div>
          <div class="infinite-button-row">
            <Button type="button" size="sm" disabled={isDisabled()} onClick={() => void save()}>
              {t("common.save")}
            </Button>
            <Button type="button" size="sm" variant="outline" disabled={isDisabled()} onClick={() => void reset()}>
              {t("infinite.action.resetDefaults")}
            </Button>
          </div>
        </div>
      </Show>
    </div>
  );
}
