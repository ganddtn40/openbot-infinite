import type { InfiniteMode, InfiniteOutcome, InfiniteStatus, InfiniteTokens } from "@openbot/contracts/ipc";
import { Button, Settings, Switch, TriangleAlert, Zap } from "@openbot/ui";
import { useText } from "@openbot/ui/text";
import { createSignal, For, onCleanup, Show } from "solid-js";
import { actionToast } from "../../action-toast";
import { InfinitePanel, type InfiniteTab } from "./InfinitePanel";
import {
  INFINITE_EXTRA_MODES,
  INFINITE_MODE_KEYS,
  INFINITE_STATUS_KEYS,
  infiniteStatusKind,
  repairInfiniteText,
} from "./infinite-labels";
import { infinitePort } from "./infinite-port";

const POLL_MS = 2_500;
const BUSY_POLL_MS = 1_000;
// /tokens reconciles the token store against SQLite, so the always-visible bar does not need it every status tick.
const TOKENS_POLL_MS = 30_000;

export function InfiniteBar() {
  const api = infinitePort();
  if (!api) return null;
  const { t, format, errorMessage } = useText();
  const [snapshot, setSnapshot] = createSignal<InfiniteStatus | null>(null);
  const [tokens, setTokens] = createSignal<InfiniteTokens | null>(null);
  const [failed, setFailed] = createSignal(false);
  const [loadError, setLoadError] = createSignal<string | null>(null);
  const [busy, setBusy] = createSignal<string | null>(null);
  const [advanced, setAdvanced] = createSignal(false);
  const [panelOpen, setPanelOpen] = createSignal(false);
  const [tab, setTab] = createSignal<InfiniteTab>("status");
  let polling = false;
  let disposed = false;
  let lastTokensAt = 0;
  let pollTimer: ReturnType<typeof setTimeout> | null = null;

  const refresh = async (forceTokens = false): Promise<void> => {
    if (polling) return;
    polling = true;
    try {
      const wantTokens = forceTokens || tokens() === null || Date.now() - lastTokensAt >= TOKENS_POLL_MS;
      const [statusResult, tokensResult] = await Promise.allSettled([
        api.snapshot(),
        wantTokens ? api.tokens() : Promise.resolve(null),
      ]);
      if (statusResult.status === "rejected") throw statusResult.reason;
      if (disposed) return;
      setSnapshot(statusResult.value);
      if (wantTokens) lastTokensAt = Date.now();
      if (tokensResult.status === "fulfilled" && tokensResult.value) setTokens(tokensResult.value);
      setFailed(false);
      setLoadError(null);
    } catch (caught) {
      if (disposed) return;
      setFailed(true);
      setLoadError(errorMessage(caught, t("infinite.loadFailed")));
    } finally {
      polling = false;
      schedule();
    }
  };

  const isBusyStatus = () => {
    const current = snapshot();
    return current !== null && (current.rotating || current.recovering);
  };

  const schedule = () => {
    if (disposed) return;
    if (pollTimer) clearTimeout(pollTimer);
    const visible = document.visibilityState === "visible";
    pollTimer = setTimeout(
      () => {
        if (document.visibilityState === "visible") void refresh();
        else schedule();
      },
      visible && isBusyStatus() ? BUSY_POLL_MS : POLL_MS,
    );
  };

  onCleanup(() => {
    disposed = true;
    if (pollTimer) clearTimeout(pollTimer);
  });
  void refresh(true);

  const isReady = () => snapshot() !== null;
  const isBlocked = () => !isReady() || busy() !== null;
  const modeVariant = (mode: InfiniteMode) => (snapshot()?.mode === mode ? "default" : "ghost");
  const isCurrentMode = (mode: InfiniteMode) => snapshot()?.mode === mode;
  const rotateChecked = () => snapshot()?.options.rotateForever ?? false;
  const statusKind = () => infiniteStatusKind(snapshot(), failed());
  const statusLabel = () => t(INFINITE_STATUS_KEYS[statusKind()]);
  const statusText = () => {
    const current = snapshot();
    if (current && (current.rotating || current.recovering)) {
      const message = repairInfiniteText(current.message ?? "").trim();
      if (message) return message;
      if (current.attempt !== null) {
        return current.budget !== null
          ? t("infinite.status.attempt", { attempt: current.attempt, budget: current.budget })
          : t("infinite.status.attemptForever", { attempt: current.attempt });
      }
    }
    return statusLabel();
  };
  const ipLabel = () => {
    const current = snapshot();
    const ip = current?.ip || current?.statusIp || "";
    return ip.length > 0 ? ip : t("infinite.ip.none");
  };
  const tokenTotal = () => format.compact(tokens()?.allTime.total ?? 0);
  const advancedLabel = () => (advanced() ? t("infinite.mode.less") : t("infinite.mode.more"));
  const statusVariant = () => (failed() ? "destructive-ghost" : "outline");
  const settingsVariant = () => (tab() === "settings" && panelOpen() ? "secondary" : "ghost");

  function openPanel(next: InfiniteTab): void {
    setTab(next);
    setPanelOpen(true);
    void refresh(true);
  }

  const run = async (key: string, action: () => Promise<boolean>): Promise<void> => {
    if (busy()) return;
    setBusy(key);
    try {
      await action();
    } catch (caught) {
      actionToast.error(errorMessage(caught, t("infinite.actionFailed")));
    } finally {
      await refresh();
      setBusy(null);
    }
  };

  const runOutcome = (key: string, action: () => Promise<InfiniteOutcome>): Promise<void> =>
    run(key, async () => {
      const result = await action();
      if (result.ok) return true;
      actionToast.warning(repairInfiniteText(result.message ?? t("infinite.actionFailed")));
      return false;
    });

  const changeMode = (mode: InfiniteMode): Promise<void> => runOutcome(`mode:${mode}`, () => api.setMode(mode));

  const setRotate = (checked: boolean): Promise<void> =>
    run("rotate", async () => {
      await api.setOptions({ rotateForever: checked });
      return true;
    });

  return (
    <>
      <section class="infinite-bar" aria-label={t("infinite.title")}>
        <div class="infinite-bar-row">
          <div class="infinite-bar-modes">
            <Button
              type="button"
              size="xs"
              variant={modeVariant("AUTO")}
              aria-pressed={isCurrentMode("AUTO") ? "true" : "false"}
              disabled={isBlocked()}
              onClick={() => void changeMode("AUTO")}
            >
              {t(INFINITE_MODE_KEYS.AUTO)}
            </Button>
            <Button
              type="button"
              size="xs"
              variant={modeVariant("NONE")}
              aria-pressed={isCurrentMode("NONE") ? "true" : "false"}
              disabled={isBlocked()}
              onClick={() => void changeMode("NONE")}
            >
              {t(INFINITE_MODE_KEYS.NONE)}
            </Button>
            <Show when={advanced()}>
              <For each={INFINITE_EXTRA_MODES}>
                {(mode) => (
                  <Button
                    type="button"
                    size="xs"
                    variant={modeVariant(mode)}
                    aria-pressed={isCurrentMode(mode) ? "true" : "false"}
                    disabled={isBlocked()}
                    onClick={() => void changeMode(mode)}
                  >
                    {t(INFINITE_MODE_KEYS[mode])}
                  </Button>
                )}
              </For>
            </Show>
            <Button type="button" size="xs" variant="ghost" onClick={() => setAdvanced(!advanced())}>
              {advancedLabel()}
            </Button>
          </div>
          <div class="infinite-bar-actions">
            <Button type="button" size="xs" variant={statusVariant()} onClick={() => openPanel("status")}>
              <Show when={failed()} fallback={<span class="infinite-bar-dot" aria-hidden="true" />}>
                <TriangleAlert aria-hidden="true" />
              </Show>
              <span class="infinite-bar-status" title={statusText()}>
                {statusText()}
              </span>
              <span class="infinite-bar-ip" title={ipLabel()}>
                {ipLabel()}
              </span>
            </Button>
            <Button
              type="button"
              size="xs"
              variant="outline"
              disabled={isBlocked()}
              onClick={() => void runOutcome("ip", () => api.newIp())}
            >
              {t("infinite.action.changeIp")}
            </Button>
            <Button
              type="button"
              size="xs"
              variant="ghost"
              disabled={isBlocked()}
              onClick={() => void runOutcome("fix", () => api.fixConnection())}
            >
              {t("infinite.action.fixConnection")}
            </Button>
            <span class="infinite-bar-toggle">
              <span class="infinite-bar-label">{t("infinite.rotate")}</span>
              <Switch
                size="sm"
                aria-label={t("infinite.rotate")}
                checked={rotateChecked()}
                disabled={isBlocked()}
                onChange={(checked) => void setRotate(checked)}
              />
            </span>
            <Button type="button" size="xs" variant="ghost" onClick={() => openPanel("agents")}>
              <Zap aria-hidden="true" />
              <span>{t("infinite.tab.agents")}</span>
            </Button>
            <Button type="button" size="xs" variant={settingsVariant()} onClick={() => openPanel("settings")}>
              <Settings aria-hidden="true" />
              <span>{t("infinite.tab.settings")}</span>
            </Button>
            <span class="infinite-bar-tokens">{t("infinite.tokens.total", { total: tokenTotal() })}</span>
          </div>
        </div>
        <Show when={failed()}>
          <p class="infinite-bar-error">{loadError() ?? t("infinite.loadFailed")}</p>
        </Show>
      </section>
      <InfinitePanel
        api={api}
        open={panelOpen()}
        tab={tab()}
        onTabChange={setTab}
        onOpenChange={setPanelOpen}
        onClose={() => setPanelOpen(false)}
        snapshot={snapshot()}
        tokens={tokens()}
        onChanged={() => {
          void refresh();
        }}
      />
    </>
  );
}
