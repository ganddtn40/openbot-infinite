import type { InfiniteMode, InfiniteStatus } from "@openbot/contracts/ipc";
import type { AppTextKey } from "@openbot/i18n";

export const INFINITE_MODE_KEYS = {
  AUTO: "infinite.mode.auto",
  WARP: "infinite.mode.warp",
  TOR: "infinite.mode.tor",
  PROXY: "infinite.mode.proxy",
  SOCKS: "infinite.mode.socks",
  MULLVAD: "infinite.mode.mullvad",
  WINDSCRIBE: "infinite.mode.windscribe",
  PSIPHON: "infinite.mode.psiphon",
  LANTERN: "infinite.mode.lantern",
  URNETWORK: "infinite.mode.urnetwork",
  NONE: "infinite.mode.none",
} as const satisfies Record<InfiniteMode, string>;

const MODE_LABEL_KEYS: Readonly<Record<string, AppTextKey>> = INFINITE_MODE_KEYS;

export function infiniteModeKey(value: string): AppTextKey | null {
  return Object.hasOwn(MODE_LABEL_KEYS, value) ? (MODE_LABEL_KEYS[value] ?? null) : null;
}

export const INFINITE_EXTRA_MODES: readonly InfiniteMode[] = [
  "WARP",
  "TOR",
  "PROXY",
  "SOCKS",
  "MULLVAD",
  "WINDSCRIBE",
  "PSIPHON",
  "LANTERN",
  "URNETWORK",
];

export const INFINITE_STATUS_KEYS = {
  starting: "infinite.status.starting",
  offline: "infinite.status.offline",
  stopped: "infinite.status.stopped",
  blocked: "infinite.status.blocked",
  recovering: "infinite.status.recovering",
  rotating: "infinite.status.rotating",
  ready: "infinite.status.ready",
} as const;

export type InfiniteStatusKind = keyof typeof INFINITE_STATUS_KEYS;

export const INFINITE_ROUTE_KEYS = {
  warp: "infinite.route.warp",
  tor: "infinite.route.tor",
  psiphon: "infinite.route.psiphon",
  lantern: "infinite.route.lantern",
  mullvad: "infinite.route.mullvad",
  windscribe: "infinite.route.windscribe",
} as const;

export type InfiniteRouteKind = keyof typeof INFINITE_ROUTE_KEYS;

export const INFINITE_ROUTES = [
  "warp",
  "tor",
  "psiphon",
  "lantern",
  "mullvad",
  "windscribe",
] as const satisfies readonly InfiniteRouteKind[];

export function infiniteStatusKind(status: InfiniteStatus | null, failed: boolean): InfiniteStatusKind {
  if (!status) return failed ? "offline" : "starting";
  if (status.stopped) return "stopped";
  if (status.blocked) return "blocked";
  if (status.recovering) return "recovering";
  if (status.rotating) return "rotating";
  return "ready";
}

const WINDOWS_1252_BYTES: Readonly<Record<string, number>> = {
  "€": 0x80,
  "‚": 0x82,
  ƒ: 0x83,
  "„": 0x84,
  "…": 0x85,
  "†": 0x86,
  "‡": 0x87,
  ˆ: 0x88,
  "‰": 0x89,
  Š: 0x8a,
  "‹": 0x8b,
  Œ: 0x8c,
  Ž: 0x8e,
  "‘": 0x91,
  "’": 0x92,
  "“": 0x93,
  "”": 0x94,
  "•": 0x95,
  "–": 0x96,
  "—": 0x97,
  "˜": 0x98,
  "™": 0x99,
  š: 0x9a,
  "›": 0x9b,
  œ: 0x9c,
  ž: 0x9e,
  Ÿ: 0x9f,
};

export function repairInfiniteText(value: string): string {
  if (!/[âÃ]/.test(value)) return value;
  const bytes: number[] = [];
  for (const char of value) {
    const mapped = WINDOWS_1252_BYTES[char];
    if (mapped !== undefined) {
      bytes.push(mapped);
      continue;
    }
    const code = char.codePointAt(0) ?? 0;
    if (code > 255) return value;
    bytes.push(code);
  }
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(Uint8Array.from(bytes));
  } catch {
    return value;
  }
}
