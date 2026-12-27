import type { InfiniteAgentPreset, InfiniteAgentsState } from "@openbot/contracts/ipc";
import { Button, IconButton, Input, Switch, Textarea, Trash2 } from "@openbot/ui";
import { useText } from "@openbot/ui/text";
import { createSignal, For, onSettled, Show } from "solid-js";
import { actionToast } from "../../action-toast";
import type { InfiniteApi } from "./infinite-port";

interface InfiniteAgentsSectionProps {
  api: InfiniteApi;
}

export function InfiniteAgentsSection(props: InfiniteAgentsSectionProps) {
  const { t, format, errorMessage } = useText();
  const [agents, setAgents] = createSignal<InfiniteAgentsState | null>(null);
  const [content, setContent] = createSignal("");
  const [presetName, setPresetName] = createSignal("");
  const [loading, setLoading] = createSignal(true);
  const [busy, setBusy] = createSignal<string | null>(null);
  const isDisabled = () => busy() !== null;

  function applyState(next: InfiniteAgentsState, syncContent: boolean): void {
    setAgents(next);
    if (syncContent) setContent(next.content);
  }

  async function load(): Promise<void> {
    try {
      applyState(await props.api.agentsMd(), true);
    } catch (caught) {
      actionToast.error(errorMessage(caught, t("infinite.actionFailed")));
    } finally {
      setLoading(false);
    }
  }
  onSettled(() => {
    void load();
  });

  async function run(key: string, action: () => Promise<void>): Promise<void> {
    if (busy()) return;
    setBusy(key);
    try {
      await action();
    } catch (caught) {
      actionToast.error(errorMessage(caught, t("infinite.actionFailed")));
    } finally {
      setBusy(null);
    }
  }

  function toggleEnabled(enabled: boolean): Promise<void> {
    return run("toggle", async () => {
      applyState(await props.api.setAgentsEnabled(enabled), false);
    });
  }

  function saveContent(): Promise<void> {
    return run("save", async () => {
      applyState(await props.api.setAgentsContent({ content: content() }), true);
      actionToast.success(t("infinite.agents.saved"));
    });
  }

  function resetContent(): Promise<void> {
    return run("reset", async () => {
      applyState(await props.api.resetAgentsContent(), true);
      actionToast.success(t("infinite.agents.resetDone"));
    });
  }

  function applyPreset(id: string): Promise<void> {
    return run(`preset:${id}`, async () => {
      const text = await props.api.agentsPreset(id);
      applyState(await props.api.setAgentsContent({ content: text }), true);
      actionToast.success(t("infinite.agents.presetApplied"));
    });
  }

  function deletePreset(id: string): Promise<void> {
    return run(`delete:${id}`, async () => {
      applyState(await props.api.deleteAgentsPreset(id), false);
      actionToast.success(t("infinite.agents.presetDeleted"));
    });
  }

  function savePreset(): Promise<void> {
    const name = presetName().trim();
    if (name.length === 0) return Promise.resolve();
    return run("preset-save", async () => {
      applyState(await props.api.saveAgentsPreset({ name, content: content() }), true);
      setPresetName("");
      actionToast.success(t("infinite.agents.presetSaved"));
    });
  }

  const tooLong = (state: InfiniteAgentsState | null) => state !== null && content().length > state.max;
  const allPresets = (state: InfiniteAgentsState): InfiniteAgentPreset[] => [...state.bundled, ...state.presets];
  const saveDisabled = (state: InfiniteAgentsState) => isDisabled() || tooLong(state);
  const presetSaveDisabled = (state: InfiniteAgentsState) => saveDisabled(state) || presetName().trim().length === 0;

  return (
    <div class="infinite-section">
      <h3 class="infinite-heading">{t("infinite.agents.title")}</h3>
      <Show
        when={agents()}
        fallback={<p class="infinite-muted">{loading() ? t("common.loading") : t("infinite.actionFailed")}</p>}
      >
        {(current) => (
          <>
            <div class="infinite-field-row">
              <span>{t("infinite.agents.enabled")}</span>
              <Switch
                size="sm"
                aria-label={t("infinite.agents.enabled")}
                checked={current().enabled}
                disabled={isDisabled()}
                onChange={(checked) => void toggleEnabled(checked)}
              />
            </div>
            <label class="infinite-field">
              <span class="infinite-field-label">{t("infinite.agents.content")}</span>
              <Textarea
                rows={10}
                size="sm"
                value={content()}
                disabled={isDisabled()}
                invalid={tooLong(current())}
                onValueChange={setContent}
              />
            </label>
            <p class="infinite-muted">
              {t("infinite.agents.length", {
                count: format.number(content().length),
                max: format.number(current().max),
              })}
            </p>
            <div class="infinite-button-row">
              <Button type="button" size="sm" disabled={saveDisabled(current())} onClick={() => void saveContent()}>
                {t("common.save")}
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={isDisabled()}
                onClick={() => void resetContent()}
              >
                {t("infinite.agents.reset")}
              </Button>
            </div>
            <Show when={current().file.length > 0}>
              <p class="infinite-muted infinite-mono">{t("infinite.agents.file", { path: current().file })}</p>
            </Show>
            <section class="infinite-block">
              <h4 class="infinite-subheading">{t("infinite.agents.presets")}</h4>
              <Show
                when={allPresets(current()).length > 0}
                fallback={<p class="infinite-muted">{t("infinite.agents.empty")}</p>}
              >
                <ul class="infinite-presets">
                  <For each={current().bundled}>
                    {(preset) => (
                      <li class="infinite-preset-row">
                        <Button
                          type="button"
                          size="xs"
                          variant="ghost"
                          disabled={isDisabled()}
                          onClick={() => void applyPreset(preset.id)}
                        >
                          {preset.name}
                        </Button>
                      </li>
                    )}
                  </For>
                  <For each={current().presets}>
                    {(preset) => (
                      <li class="infinite-preset-row">
                        <Button
                          type="button"
                          size="xs"
                          variant="ghost"
                          disabled={isDisabled()}
                          onClick={() => void applyPreset(preset.id)}
                        >
                          {preset.name}
                        </Button>
                        <IconButton
                          type="button"
                          variant="ghost"
                          size="icon-xs"
                          label={t("infinite.action.deletePreset")}
                          disabled={isDisabled()}
                          onClick={() => void deletePreset(preset.id)}
                        >
                          <Trash2 aria-hidden="true" />
                        </IconButton>
                      </li>
                    )}
                  </For>
                </ul>
              </Show>
              <div class="infinite-preset-save">
                <label class="infinite-field">
                  <span class="infinite-field-label">{t("infinite.agents.presetName")}</span>
                  <Input
                    size="sm"
                    maxlength={80}
                    value={presetName()}
                    disabled={isDisabled()}
                    onValueChange={setPresetName}
                  />
                </label>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={presetSaveDisabled(current())}
                  onClick={() => void savePreset()}
                >
                  {t("infinite.agents.presetSave")}
                </Button>
              </div>
            </section>
          </>
        )}
      </Show>
    </div>
  );
}
