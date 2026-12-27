import type { InfiniteStatus, InfiniteTokens } from "@openbot/contracts/ipc";
import type { AppTextKey } from "@openbot/i18n";
import { Button, Dialog, IconButton, X } from "@openbot/ui";
import { useText } from "@openbot/ui/text";
import { For, Show } from "solid-js";
import { InfiniteAgentsSection } from "./InfiniteAgentsSection";
import { InfiniteProvidersSection } from "./InfiniteProvidersSection";
import { InfiniteSettingsSection } from "./InfiniteSettingsSection";
import { InfiniteStatusSection } from "./InfiniteStatusSection";
import type { InfiniteApi } from "./infinite-port";

export type InfiniteTab = "status" | "settings" | "providers" | "agents";

const TABS: readonly { readonly id: InfiniteTab; readonly label: AppTextKey }[] = [
  { id: "status", label: "infinite.tab.status" },
  { id: "settings", label: "infinite.tab.settings" },
  { id: "providers", label: "infinite.tab.providers" },
  { id: "agents", label: "infinite.tab.agents" },
];

interface InfinitePanelProps {
  api: InfiniteApi;
  open: boolean;
  tab: InfiniteTab;
  onTabChange: (tab: InfiniteTab) => void;
  onOpenChange: (open: boolean) => void;
  onClose: () => void;
  snapshot: InfiniteStatus | null;
  tokens: InfiniteTokens | null;
  onChanged: () => void;
}

export function InfinitePanel(props: InfinitePanelProps) {
  const { t } = useText();
  const tabVariant = (id: InfiniteTab) => (props.tab === id ? "secondary" : "ghost");
  const isTab = (id: InfiniteTab) => () => props.tab === id;
  const isStatus = () => props.tab === "status";
  const isSettings = () => props.tab === "settings";
  const isProviders = () => props.tab === "providers";
  const isAgents = () => props.tab === "agents";

  return (
    <Dialog.Root open={props.open} onOpenChange={props.onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay class="infinite-dialog-overlay" />
        <Dialog.Content class="infinite-dialog">
          <header class="infinite-dialog-header">
            <Dialog.Title class="infinite-dialog-title">{t("infinite.title")}</Dialog.Title>
            <IconButton type="button" variant="ghost" size="icon-sm" label={t("common.close")} onClick={props.onClose}>
              <X aria-hidden="true" />
            </IconButton>
          </header>
          <div class="infinite-tabs">
            <For each={TABS}>
              {(entry) => (
                <Button
                  type="button"
                  size="xs"
                  variant={tabVariant(entry.id)}
                  aria-pressed={isTab(entry.id)() ? "true" : "false"}
                  onClick={() => props.onTabChange(entry.id)}
                >
                  {t(entry.label)}
                </Button>
              )}
            </For>
          </div>
          <div class="infinite-dialog-body">
            <Show when={isStatus()}>
              <InfiniteStatusSection
                api={props.api}
                snapshot={props.snapshot}
                tokens={props.tokens}
                onChanged={props.onChanged}
              />
            </Show>
            <Show when={isSettings()}>
              <InfiniteSettingsSection api={props.api} snapshot={props.snapshot} onChanged={props.onChanged} />
            </Show>
            <Show when={isProviders()}>
              <InfiniteProvidersSection api={props.api} />
            </Show>
            <Show when={isAgents()}>
              <InfiniteAgentsSection api={props.api} />
            </Show>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
