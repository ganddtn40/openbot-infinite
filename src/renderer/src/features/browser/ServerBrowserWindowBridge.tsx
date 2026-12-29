import { Loading, lazy, Show } from "solid-js";
import { useConversationController } from "../conversation/conversation-controller-context";

const ServerBrowserWindowRelay = lazy(() =>
  import("./ServerBrowserWindowRelay").then((module) => ({ default: module.ServerBrowserWindowRelay })),
);

export function ServerBrowserWindowBridge() {
  const { browserWindowOpen, chatBrowserWindowBridges } = useConversationController();
  return (
    <Show when={browserWindowOpen() && chatBrowserWindowBridges() === 0}>
      <Loading fallback={null}>
        <ServerBrowserWindowRelay />
      </Loading>
    </Show>
  );
}
