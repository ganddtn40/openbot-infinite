import type { InfiniteProviders } from "@openbot/contracts/ipc";
import { Button, Input, Switch } from "@openbot/ui";
import { useText } from "@openbot/ui/text";
import { createSignal, onSettled, Show } from "solid-js";
import { actionToast } from "../../action-toast";
import type { InfiniteApi } from "./infinite-port";

interface InfiniteProvidersSectionProps {
  api: InfiniteApi;
}

export function InfiniteProvidersSection(props: InfiniteProvidersSectionProps) {
  const { t, errorMessage } = useText();
  const [providers, setProviders] = createSignal<InfiniteProviders | null>(null);
  const [loading, setLoading] = createSignal(true);
  const [busy, setBusy] = createSignal<string | null>(null);
  const [deepaiKey, setDeepaiKey] = createSignal("");
  const [omniUrl, setOmniUrl] = createSignal("");
  const [omniKey, setOmniKey] = createSignal("");
  const [refreshOmni, setRefreshOmni] = createSignal(false);
  const isDisabled = () => busy() !== null;

  async function load(): Promise<void> {
    try {
      const next = await props.api.providers();
      setProviders(next);
      setOmniUrl(next.omnirouteUrl);
    } catch (caught) {
      actionToast.error(errorMessage(caught, t("infinite.actionFailed")));
    } finally {
      setLoading(false);
    }
  }
  onSettled(() => {
    void load();
  });

  async function save(): Promise<void> {
    if (busy()) return;
    setBusy("save");
    try {
      const result = await props.api.saveProviders({
        deepaiKey: deepaiKey(),
        omnirouteUrl: omniUrl().trim(),
        omnirouteKey: omniKey(),
        refreshOmni: refreshOmni(),
      });
      setDeepaiKey("");
      setOmniKey("");
      setRefreshOmni(false);
      actionToast.success(result.message.trim() ? result.message : t("infinite.providers.saved"));
      await load();
    } catch (caught) {
      actionToast.error(errorMessage(caught, t("infinite.actionFailed")));
    } finally {
      setBusy(null);
    }
  }

  async function login(): Promise<void> {
    if (busy()) return;
    setBusy("login");
    try {
      const result = await props.api.deepAiLogin();
      if (result.ok) {
        actionToast.success(result.message ?? t("infinite.providers.deepaiConnected"));
        await load();
      } else {
        actionToast.warning(result.message ?? t("infinite.providers.deepaiDisconnected"));
      }
    } catch (caught) {
      actionToast.error(errorMessage(caught, t("infinite.actionFailed")));
    } finally {
      setBusy(null);
    }
  }

  return (
    <div class="infinite-section">
      <h3 class="infinite-heading">{t("infinite.providers.title")}</h3>
      <Show
        when={providers()}
        fallback={<p class="infinite-muted">{loading() ? t("common.loading") : t("infinite.actionFailed")}</p>}
      >
        {(current) => (
          <>
            <section class="infinite-block">
              <h4 class="infinite-subheading">{t("infinite.providers.deepai")}</h4>
              <p class="infinite-message">
                {current().deepai
                  ? t("infinite.providers.deepaiConnected")
                  : t("infinite.providers.deepaiDisconnected")}
              </p>
              <Show when={current().deepaiKey}>
                <p class="infinite-muted">{t("infinite.providers.deepaiKeySaved")}</p>
              </Show>
              <div class="infinite-button-row">
                <Button type="button" size="sm" variant="outline" disabled={isDisabled()} onClick={() => void login()}>
                  {t("infinite.action.loginDeepAi")}
                </Button>
              </div>
              <label class="infinite-field">
                <span class="infinite-field-label">{t("infinite.providers.deepaiKey")}</span>
                <Input
                  type="password"
                  size="sm"
                  autocomplete="off"
                  value={deepaiKey()}
                  disabled={isDisabled()}
                  onValueChange={setDeepaiKey}
                />
              </label>
            </section>
            <section class="infinite-block">
              <h4 class="infinite-subheading">{t("infinite.providers.omniroute")}</h4>
              <label class="infinite-field">
                <span class="infinite-field-label">{t("infinite.providers.omnirouteUrl")}</span>
                <Input
                  size="sm"
                  autocomplete="off"
                  value={omniUrl()}
                  disabled={isDisabled()}
                  onValueChange={setOmniUrl}
                />
              </label>
              <label class="infinite-field">
                <span class="infinite-field-label">{t("infinite.providers.omnirouteKey")}</span>
                <Input
                  type="password"
                  size="sm"
                  autocomplete="off"
                  value={omniKey()}
                  disabled={isDisabled()}
                  onValueChange={setOmniKey}
                />
              </label>
              <div class="infinite-field-row">
                <span>{t("infinite.providers.refreshOmni")}</span>
                <Switch
                  size="sm"
                  aria-label={t("infinite.providers.refreshOmni")}
                  checked={refreshOmni()}
                  disabled={isDisabled()}
                  onChange={setRefreshOmni}
                />
              </div>
            </section>
            <p class="infinite-muted">{t("infinite.providers.vault", { service: current().vaultService })}</p>
            <div class="infinite-button-row">
              <Button type="button" size="sm" disabled={isDisabled()} onClick={() => void save()}>
                {t("common.save")}
              </Button>
            </div>
          </>
        )}
      </Show>
    </div>
  );
}
