import type { OpenBotDesktopApi } from "@openbot/contracts/ipc";

export type InfiniteApi = OpenBotDesktopApi["infinite"];

export function infinitePort(): InfiniteApi | null {
  return window.openbot?.infinite ?? null;
}
