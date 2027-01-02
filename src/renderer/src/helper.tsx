import { installPointerFocusGuard } from "@openbot/ui/pointer-focus";
import { render } from "@solidjs/web";
import { syncAppearance, syncAppFonts } from "./sync-appearance";
import "./dev-worktree";
import { I18nProvider } from "./i18n-context";
import { syncLogoColor } from "./logo-color";
import { markSoftwareRendering } from "./software-rendering";
import "./styles/helper.css";

const root = document.getElementById("root");

if (!root) {
  throw new Error("Renderer root element was not found.");
}

installPointerFocusGuard();
markSoftwareRendering();

const query = new URLSearchParams(window.location.search);
const surface = query.get("surface");
if (surface) document.documentElement.dataset.surface = surface;
if (surface === "dynamic-island") syncAppFonts();
else syncAppearance({ sweep: false });
syncLogoColor();

// Each helper window only loads the surface it renders; preloading every overlay surface cost ~60 extra chunks per window.
async function loadSurface() {
  if (surface === "screen-ink") {
    const { ScreenInkSurface } = await import("./features/screen-ask/ScreenInkSurface");
    return () => <ScreenInkSurface />;
  }
  if (surface === "dynamic-island") {
    const { DynamicIslandSurface } = await import("./features/dynamic-island/DynamicIslandSurface");
    return () => (
      <I18nProvider waitForLanguage>
        <DynamicIslandSurface />
      </I18nProvider>
    );
  }
  if (surface === "browser-dock") {
    const { BrowserDockSurface } = await import("./features/browser/BrowserDockSurface");
    return () => (
      <I18nProvider waitForLanguage>
        <BrowserDockSurface />
      </I18nProvider>
    );
  }
  if (surface === "agent-dock") {
    const [{ ChatChartProvider }, { AgentDockSurface }] = await Promise.all([
      import("./features/conversation/chat-chart"),
      import("./features/agent-dock/AgentDockSurface"),
    ]);
    return () => (
      <I18nProvider waitForLanguage>
        <ChatChartProvider>
          <AgentDockSurface />
        </ChatChartProvider>
      </I18nProvider>
    );
  }
  if (surface === "screen-ask") {
    const [{ ChatChartProvider }, { ScreenAskSurface }] = await Promise.all([
      import("./features/conversation/chat-chart"),
      import("./features/screen-ask/ScreenAskSurface"),
    ]);
    return () => (
      <I18nProvider waitForLanguage>
        <ChatChartProvider>
          <ScreenAskSurface />
        </ChatChartProvider>
      </I18nProvider>
    );
  }
  if (surface === "selection-speech") {
    const { SelectionSpeechPopup } = await import("./features/speech/SelectionSpeechPopup");
    return () => (
      <I18nProvider waitForLanguage>
        <SelectionSpeechPopup />
      </I18nProvider>
    );
  }
  if (surface === "wisper") {
    const { WisperSurface } = await import("./features/wisper/WisperSurface");
    return () => (
      <I18nProvider waitForLanguage>
        <WisperSurface />
      </I18nProvider>
    );
  }
  if (surface === "computer-use-highlight") {
    const { ComputerUseHighlightSurface } = await import("./features/computer-use/ComputerUseHighlightSurface");
    return () => (
      <I18nProvider waitForLanguage>
        <ComputerUseHighlightSurface />
      </I18nProvider>
    );
  }
  if (surface === "computer-use-permission-guide") {
    const { ComputerUsePermissionGuide } = await import("./features/computer-use/ComputerUsePermissionGuide");
    return () => <ComputerUsePermissionGuide />;
  }
  if (surface === "computer-use-permission-help") {
    const { ComputerUsePermissionHelp, permissionFromQuery } = await import(
      "./features/computer-use/ComputerUsePermissionHelp"
    );
    return () => (
      <I18nProvider waitForLanguage>
        <ComputerUsePermissionHelp
          permission={permissionFromQuery(window.location.search)}
          sunshine={query.get("application") === "sunshine"}
          screenAsk={query.get("application") === "screen-ask"}
        />
      </I18nProvider>
    );
  }
  throw new Error(`Unknown helper surface: ${String(surface)}.`);
}

const Surface = await loadSurface();
render(Surface, root);
