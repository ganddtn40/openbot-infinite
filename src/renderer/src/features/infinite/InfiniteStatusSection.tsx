import type { InfiniteHistoryItem, InfiniteOutcome, InfiniteStatus, InfiniteTokens } from "@openbot/contracts/ipc";
import { Button, IconButton, RefreshCw } from "@openbot/ui";
import { useText } from "@openbot/ui/text";
import { createSignal, For, onSettled, Show } from "solid-js";
import { actionToast } from "../../action-toast";
import { writeClipboardText } from "../../clipboard";
import {
  INFINITE_ROUTE_KEYS,
  INFINITE_ROUTES,
  INFINITE_STATUS_KEYS,
  infiniteModeKey,
  infiniteStatusKind,
  repairInfiniteText,
} from "./infinite-labels";
import type { InfiniteApi } from "./infinite-port";

interface InfiniteStatusSectionProps {
  api: InfiniteApi;
  snapshot: InfiniteStatus | null;
  tokens: InfiniteTokens | null;
  onChanged: () => void;
}

export function InfiniteStatusSection(props: InfiniteStatusSectionProps) {
  const { t, format, errorMessage } = useText();
  const [busy, setBusy] = createSignal<string | null>(null);
  const [history, setHistory] = createSignal<InfiniteHistoryItem[]>([]);
  const [historyLoading, setHistoryLoading] = createSignal(false);

  async function loadHistory(): Promise<void> {
    if (historyLoading()) return;
    setHistoryLoading(true);
    try {
      setHistory(await props.api.history());
    } catch (caught) {
      actionToast.error(errorMessage(caught, t("infinite.actionFailed")));
    } finally {
      setHistoryLoading(false);
    }
  }
  onSettled(() => {
    void loadHistory();
  });

  const isDisabled = () => busy() !== null;

  async function run(key: string, action: () => Promise<void>): Promise<void> {
    if (busy()) return;
    setBusy(key);
    try {
      await action();
    } catch (caught) {
      actionToast.error(errorMessage(caught, t("infinite.actionFailed")));
    } finally {
      await loadHistory();
      props.onChanged();
      setBusy(null);
    }
  }

  function runOutcome(key: string, action: () => Promise<InfiniteOutcome>): Promise<void> {
    return run(key, async () => {
      const result = await action();
      if (!result.ok) actionToast.warning(result.message ?? t("infinite.actionFailed"));
    });
  }

  function checkIp(): Promise<void> {
    return run("check", async () => {
      const result = await props.api.checkIp();
      if (result.ok && result.ip) {
        actionToast.success(t("infinite.action.checkIpResult", { ip: result.ip }));
        return;
      }
      if (result.message) actionToast.warning(repairInfiniteText(result.message));
      else actionToast.error(t("infinite.actionFailed"));
    });
  }

  function copyDiagnostics(): Promise<void> {
    return run("diagnostics", async () => {
      const result = await props.api.diagnostics();
      await writeClipboardText(result.result);
      actionToast.success(t("infinite.action.diagnosticsCopied"));
    });
  }

  const recoveryText = (value: number | null) =>
    value === null ? t("infinite.tokens.recoveryNone") : t("infinite.tokens.recoveryMs", { ms: format.number(value) });
  const modeLabel = (value: string) => {
    const key = infiniteModeKey(value);
    return key ? t(key) : value;
  };
  const visibleMessage = (status: InfiniteStatus) => {
    const message = status.message.trim();
    if (!message) return "";
    // Persisted "(done)" notes from older rotations stay in the status slot after a restart.
    if (infiniteStatusKind(status, false) === "ready" && message.endsWith("(done)")) return "";
    return repairInfiniteText(message);
  };

  return (
    <div class="infinite-section">
      <Show when={props.snapshot} fallback={<p class="infinite-muted">{t("infinite.loadFailed")}</p>}>
        {(status) => (
          <>
            <h3 class="infinite-heading">{t("infinite.status.heading")}</h3>
            <Show when={visibleMessage(status()).length > 0}>
              <p class="infinite-message">{visibleMessage(status())}</p>
            </Show>
            <dl class="infinite-facts">
              <div class="infinite-fact">
                <dt>{t("infinite.status.label")}</dt>
                <dd>{t(INFINITE_STATUS_KEYS[infiniteStatusKind(status(), false)])}</dd>
              </div>
              <div class="infinite-fact">
                <dt>{t("infinite.ip.label")}</dt>
                <dd>{status().ip || status().statusIp || t("infinite.ip.none")}</dd>
              </div>
              <div class="infinite-fact">
                <dt>{t("infinite.route.label")}</dt>
                <dd>{status().active ? modeLabel(status().active) : t("infinite.route.none")}</dd>
              </div>
              <div class="infinite-fact">
                <dt>{t("infinite.proxy.label")}</dt>
                <dd>{status().proxy ?? t("infinite.proxy.none")}</dd>
              </div>
              <div class="infinite-fact">
                <dt>{t("infinite.burned.label")}</dt>
                <dd>{format.number(status().burned)}</dd>
              </div>
              <div class="infinite-fact infinite-fact-wide">
                <dt>{t("infinite.gate.label")}</dt>
                <dd class="infinite-mono">{status().gate}</dd>
              </div>
            </dl>
            <div class="infinite-routes">
              <span class="infinite-routes-label">{t("infinite.routes.label")}</span>
              <For each={INFINITE_ROUTES}>
                {(route) => (
                  <span class="infinite-chip" data-ready={status().routes[route] ? "true" : "false"}>
                    {t(INFINITE_ROUTE_KEYS[route])}
                  </span>
                )}
              </For>
            </div>
            <div class="infinite-button-row">
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={isDisabled()}
                onClick={() => void runOutcome("ip", () => props.api.newIp())}
              >
                {t("infinite.action.changeIp")}
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={isDisabled()}
                onClick={() => void runOutcome("fix", () => props.api.fixConnection())}
              >
                {t("infinite.action.fixConnection")}
              </Button>
              <Button type="button" size="sm" variant="ghost" disabled={isDisabled()} onClick={() => void checkIp()}>
                {t("infinite.action.checkIp")}
              </Button>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                disabled={isDisabled()}
                onClick={() => void runOutcome("cancel", () => props.api.cancel())}
              >
                {t("infinite.action.cancel")}
              </Button>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                disabled={isDisabled()}
                onClick={() => void runOutcome("stop", () => props.api.stopForever())}
              >
                {t("infinite.action.stop")}
              </Button>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                disabled={isDisabled()}
                onClick={() => void runOutcome("clear", () => props.api.clearBurned())}
              >
                {t("infinite.action.clearBurned")}
              </Button>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                disabled={isDisabled()}
                onClick={() => void copyDiagnostics()}
              >
                {t("infinite.action.diagnostics")}
              </Button>
            </div>
          </>
        )}
      </Show>
      <Show when={props.tokens}>
        {(tokens) => (
          <section class="infinite-block">
            <h3 class="infinite-heading">{t("infinite.tokens.heading")}</h3>
            <dl class="infinite-facts">
              <div class="infinite-fact">
                <dt>{t("infinite.tokens.allTime")}</dt>
                <dd>{format.number(tokens().allTime.total)}</dd>
              </div>
              <div class="infinite-fact">
                <dt>{t("infinite.tokens.ip")}</dt>
                <dd>{format.number(tokens().ipTokens.total)}</dd>
              </div>
              <div class="infinite-fact">
                <dt>{t("infinite.tokens.input")}</dt>
                <dd>{format.number(tokens().allTime.input)}</dd>
              </div>
              <div class="infinite-fact">
                <dt>{t("infinite.tokens.output")}</dt>
                <dd>{format.number(tokens().allTime.output)}</dd>
              </div>
              <div class="infinite-fact">
                <dt>{t("infinite.tokens.reasoning")}</dt>
                <dd>{format.number(tokens().allTime.reasoning)}</dd>
              </div>
              <div class="infinite-fact">
                <dt>{t("infinite.tokens.cacheRead")}</dt>
                <dd>{format.number(tokens().allTime.cacheRead)}</dd>
              </div>
              <div class="infinite-fact">
                <dt>{t("infinite.tokens.cacheWrite")}</dt>
                <dd>{format.number(tokens().allTime.cacheWrite)}</dd>
              </div>
              <div class="infinite-fact">
                <dt>{t("infinite.tokens.ipCount")}</dt>
                <dd>{format.number(tokens().ipCount)}</dd>
              </div>
              <div class="infinite-fact">
                <dt>{t("infinite.tokens.limitEvents")}</dt>
                <dd>{format.number(tokens().limitEvents.length)}</dd>
              </div>
              <div class="infinite-fact">
                <dt>{t("infinite.tokens.openLimitEvents")}</dt>
                <dd>{format.number(tokens().openLimitEvents)}</dd>
              </div>
              <div class="infinite-fact">
                <dt>{t("infinite.tokens.latestRecovery")}</dt>
                <dd>{recoveryText(tokens().latestRecoveryMs)}</dd>
              </div>
              <div class="infinite-fact">
                <dt>{t("infinite.tokens.avgRecovery")}</dt>
                <dd>{recoveryText(tokens().avgRecoveryMs)}</dd>
              </div>
            </dl>
          </section>
        )}
      </Show>
      <section class="infinite-block">
        <div class="infinite-block-header">
          <h3 class="infinite-heading">{t("infinite.history.heading")}</h3>
          <IconButton
            type="button"
            variant="ghost"
            size="icon-sm"
            label={t("infinite.action.refreshHistory")}
            disabled={historyLoading()}
            onClick={() => void loadHistory()}
          >
            <RefreshCw aria-hidden="true" />
          </IconButton>
        </div>
        <Show when={history().length > 0} fallback={<p class="infinite-muted">{t("infinite.history.empty")}</p>}>
          <ul class="infinite-history">
            <For each={history().slice(0, 20)}>
              {(item) => (
                <li class="infinite-history-row">
                  <span class="infinite-history-time">
                    {format.date(item.at, { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}
                  </span>
                  <span class="infinite-history-mode">{modeLabel(item.mode)}</span>
                  <span class="infinite-history-ip">{item.ip ?? ""}</span>
                  <span class="infinite-history-status">
                    {item.ok ? t("infinite.history.ok") : t("infinite.history.failed")}
                  </span>
                </li>
              )}
            </For>
          </ul>
        </Show>
      </section>
    </div>
  );
}
