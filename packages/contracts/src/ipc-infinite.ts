import {
  integerInRange,
  isBoundedString,
  isCount,
  isFiniteNumber,
  isNullableBoundedString,
} from "./ipc-bounded-values";
import {
  type DynamicRecord,
  hasOnly,
  isBoolean,
  isDynamicRecord,
  isOneOf,
  isString,
  isValueArray,
} from "./runtime-values";

export const INFINITE_MODES = [
  "AUTO",
  "WARP",
  "TOR",
  "PROXY",
  "SOCKS",
  "MULLVAD",
  "WINDSCRIBE",
  "PSIPHON",
  "LANTERN",
  "URNETWORK",
  "NONE",
] as const;
export type InfiniteMode = (typeof INFINITE_MODES)[number];

export const INFINITE_WARP_ENGINES = ["auto", "builtin", "client"] as const;
export type InfiniteWarpEngine = (typeof INFINITE_WARP_ENGINES)[number];

export const INFINITE_AGENTS_MAX_CONTENT = 750_000;
export const INFINITE_AGENTS_MAX_PRESETS = 20;
export const INFINITE_AGENTS_MAX_NAME = 80;

const TEXT_LIMIT = 20_000;
const URL_LIMIT = 2_048;
const MESSAGE_LIMIT = 100_000;
const DIAGNOSTICS_LIMIT = 1_000_000;
const ID_LIMIT = 256;
const PATH_LIMIT = 4_096;

export interface InfiniteEngineOptions {
  auto: boolean;
  country: string;
  custom: string;
  attempts: number;
  rotateUrl: string;
  vpnLocations: string;
  socks: string;
  warpEngine: InfiniteWarpEngine;
  burned: number;
  autoRoute: boolean;
  warpStable: boolean;
  failClosed: boolean;
  chainProxiesViaWarp: boolean;
  rotateForever: boolean;
  autoResumeGoal: boolean;
}

export type InfiniteOptionsPatch = Partial<Omit<InfiniteEngineOptions, "burned" | "autoRoute">>;

export interface InfiniteRoutes {
  wireproxy: boolean;
  tor: boolean;
  psiphon: boolean;
  lantern: boolean;
  mullvad: boolean;
  windscribe: boolean;
}

export interface InfiniteStatus {
  ok: true;
  mode: InfiniteMode;
  active: string;
  ip: string;
  proxy: string | null;
  rotating: boolean;
  recovering: boolean;
  burned: number;
  warp: boolean;
  warp_direct: boolean;
  tor: boolean;
  routes: InfiniteRoutes;
  gate: string;
  control: string;
  options: InfiniteEngineOptions;
  message: string;
  blocked: boolean;
  attempt: number | null;
  budget: number | null;
  forever: boolean;
  statusIp: string | null;
  stopped: boolean;
  stopGeneration: number;
  instanceId: string;
  controlProtocol: 2;
}

export interface InfiniteTokenCounts {
  input: number;
  output: number;
  reasoning: number;
  cacheRead: number;
  cacheWrite: number;
  total: number;
}

export interface InfiniteLimitEvent {
  at: number;
  sessionID: string;
  kind: string;
  recoveredAt: number | null;
  recoveryMs: number | null;
  reason?: string;
}

export interface InfiniteExitStat {
  ip: string;
  ok: number;
  total: number;
  successRate: number;
}

export interface InfiniteTokens {
  ok: true;
  allTime: InfiniteTokenCounts;
  ip: string;
  ipTokens: InfiniteTokenCounts;
  ipCount: number;
  limitEvents: InfiniteLimitEvent[];
  openLimitEvents: number;
  latestRecoveryMs: number | null;
  avgRecoveryMs: number | null;
  perExit: InfiniteExitStat[];
}

export interface InfiniteHistoryItem {
  at: number;
  mode: string;
  ok: boolean;
  ip?: string;
}

export interface InfiniteOutcome {
  ok: boolean;
  message?: string;
  ip?: string;
  proxy?: string;
  tried?: number;
  stopped?: boolean;
  stopGeneration?: number;
  instanceId?: string;
}

export interface InfiniteCheckIpResult {
  ok: boolean;
  ip?: string;
  message?: string;
}

export interface InfiniteDiagnostics {
  ok: true;
  result: string;
}

export interface InfiniteProviders {
  ok: true;
  deepai: boolean;
  deepaiKey: boolean;
  deepaiKeyVaulted: boolean;
  omniroute: boolean;
  omnirouteKey: boolean;
  omnirouteKeyVaulted: boolean;
  omnirouteUrl: string;
  vaultService: string;
}

export interface InfiniteSaveProvidersInput {
  deepaiKey: string;
  omnirouteUrl: string;
  omnirouteKey: string;
  refreshOmni: boolean;
}

export interface InfiniteSaveProvidersResult {
  ok: true;
  vaultBacked: boolean;
  vaultService: string;
  message: string;
}

export interface InfiniteAgentsContentInput {
  content: string;
}

export interface InfiniteAgentsPresetInput {
  name: string;
  content: string;
}

export interface InfiniteAgentPreset {
  id: string;
  name: string;
  length: number;
}

export interface InfiniteAgentsState {
  enabled: boolean;
  custom: boolean;
  content: string;
  default: string;
  max: number;
  maxPresets: number;
  file: string;
  localFolder: string;
  active: string;
  bundled: InfiniteAgentPreset[];
  presets: InfiniteAgentPreset[];
}

const OPTION_KEYS = [
  "auto",
  "country",
  "custom",
  "attempts",
  "rotateUrl",
  "vpnLocations",
  "socks",
  "warpEngine",
  "warpStable",
  "failClosed",
  "chainProxiesViaWarp",
  "rotateForever",
  "autoResumeGoal",
] as const;

const OPTION_KEY_SET: readonly string[] = OPTION_KEYS;

function isWarpEngine(value: unknown): value is InfiniteWarpEngine {
  return isOneOf(INFINITE_WARP_ENGINES, value);
}

function isCountRecord(value: unknown): boolean {
  return (
    isDynamicRecord(value) &&
    ["input", "output", "reasoning", "cacheRead", "cacheWrite", "total"].every((key) => isCount(value[key]))
  );
}

export function isInfiniteMode(value: unknown): value is InfiniteMode {
  return isOneOf(INFINITE_MODES, value);
}

export function isInfiniteEngineOptions(value: unknown): value is InfiniteEngineOptions {
  return (
    isDynamicRecord(value) &&
    isBoolean(value.auto) &&
    isBoundedString(value.country, 64) &&
    isBoundedString(value.custom, TEXT_LIMIT) &&
    integerInRange(value.attempts, 1, 100) &&
    isBoundedString(value.rotateUrl, URL_LIMIT) &&
    isBoundedString(value.vpnLocations, TEXT_LIMIT) &&
    isBoundedString(value.socks, TEXT_LIMIT) &&
    isWarpEngine(value.warpEngine) &&
    isCount(value.burned) &&
    isBoolean(value.autoRoute) &&
    isBoolean(value.warpStable) &&
    isBoolean(value.failClosed) &&
    isBoolean(value.chainProxiesViaWarp) &&
    isBoolean(value.rotateForever) &&
    isBoolean(value.autoResumeGoal)
  );
}

export function decodeInfiniteOptionsPatch(value: unknown): InfiniteOptionsPatch {
  if (!isDynamicRecord(value) || !hasOnly(value, OPTION_KEY_SET)) throw new Error("Invalid Infinite options.");
  const patch: InfiniteOptionsPatch = {};
  if (value.auto !== undefined) {
    if (!isBoolean(value.auto)) throw new Error("Invalid Infinite options.");
    patch.auto = value.auto;
  }
  if (value.country !== undefined) {
    if (!isBoundedString(value.country, 64)) throw new Error("Invalid Infinite options.");
    patch.country = value.country;
  }
  if (value.custom !== undefined) {
    if (!isBoundedString(value.custom, TEXT_LIMIT)) throw new Error("Invalid Infinite options.");
    patch.custom = value.custom;
  }
  if (value.attempts !== undefined) {
    if (!integerInRange(value.attempts, 1, 100)) throw new Error("Invalid Infinite options.");
    patch.attempts = value.attempts;
  }
  if (value.rotateUrl !== undefined) {
    if (!isBoundedString(value.rotateUrl, URL_LIMIT)) throw new Error("Invalid Infinite options.");
    patch.rotateUrl = value.rotateUrl;
  }
  if (value.vpnLocations !== undefined) {
    if (!isBoundedString(value.vpnLocations, TEXT_LIMIT)) throw new Error("Invalid Infinite options.");
    patch.vpnLocations = value.vpnLocations;
  }
  if (value.socks !== undefined) {
    if (!isBoundedString(value.socks, TEXT_LIMIT)) throw new Error("Invalid Infinite options.");
    patch.socks = value.socks;
  }
  if (value.warpEngine !== undefined) {
    if (!isWarpEngine(value.warpEngine)) throw new Error("Invalid Infinite options.");
    patch.warpEngine = value.warpEngine;
  }
  for (const key of ["warpStable", "failClosed", "chainProxiesViaWarp", "rotateForever", "autoResumeGoal"] as const) {
    const entry = value[key];
    if (entry === undefined) continue;
    if (!isBoolean(entry)) throw new Error("Invalid Infinite options.");
    patch[key] = entry;
  }
  return patch;
}

export function isInfiniteStatus(value: unknown): value is InfiniteStatus {
  if (!isDynamicRecord(value) || value.ok !== true) return false;
  const routes = value.routes;
  return (
    isInfiniteMode(value.mode) &&
    isBoundedString(value.active, 32) &&
    isBoundedString(value.ip, ID_LIMIT) &&
    isNullableBoundedString(value.proxy, URL_LIMIT) &&
    isBoolean(value.rotating) &&
    isBoolean(value.recovering) &&
    isCount(value.burned) &&
    isBoolean(value.warp) &&
    isBoolean(value.warp_direct) &&
    isBoolean(value.tor) &&
    isDynamicRecord(routes) &&
    isBoolean(routes.wireproxy) &&
    isBoolean(routes.tor) &&
    isBoolean(routes.psiphon) &&
    isBoolean(routes.lantern) &&
    isBoolean(routes.mullvad) &&
    isBoolean(routes.windscribe) &&
    isBoundedString(value.gate, URL_LIMIT) &&
    isBoundedString(value.control, URL_LIMIT) &&
    isInfiniteEngineOptions(value.options) &&
    isBoundedString(value.message, MESSAGE_LIMIT) &&
    isBoolean(value.blocked) &&
    (value.attempt === null || isCount(value.attempt)) &&
    (value.budget === null || isCount(value.budget)) &&
    isBoolean(value.forever) &&
    isNullableBoundedString(value.statusIp, ID_LIMIT) &&
    isBoolean(value.stopped) &&
    isCount(value.stopGeneration) &&
    isBoundedString(value.instanceId, ID_LIMIT) &&
    value.controlProtocol === 2
  );
}

function isLimitEvent(value: unknown): value is InfiniteLimitEvent {
  return (
    isDynamicRecord(value) &&
    isCount(value.at) &&
    isBoundedString(value.sessionID, ID_LIMIT) &&
    isBoundedString(value.kind, 64) &&
    (value.recoveredAt === null || isCount(value.recoveredAt)) &&
    (value.recoveryMs === null || isCount(value.recoveryMs)) &&
    (value.reason === undefined || isBoundedString(value.reason, 512))
  );
}

function isExitStat(value: unknown): value is InfiniteExitStat {
  return (
    isDynamicRecord(value) &&
    isBoundedString(value.ip, ID_LIMIT) &&
    isCount(value.ok) &&
    isCount(value.total) &&
    isFiniteNumber(value.successRate)
  );
}

export function isInfiniteTokens(value: unknown): value is InfiniteTokens {
  return (
    isDynamicRecord(value) &&
    value.ok === true &&
    isCountRecord(value.allTime) &&
    isBoundedString(value.ip, ID_LIMIT) &&
    isCountRecord(value.ipTokens) &&
    isCount(value.ipCount) &&
    isValueArray(value.limitEvents) &&
    value.limitEvents.length <= 200 &&
    value.limitEvents.every(isLimitEvent) &&
    isCount(value.openLimitEvents) &&
    (value.latestRecoveryMs === null || isCount(value.latestRecoveryMs)) &&
    (value.avgRecoveryMs === null || isCount(value.avgRecoveryMs)) &&
    isValueArray(value.perExit) &&
    value.perExit.length <= 200 &&
    value.perExit.every(isExitStat)
  );
}

export function isInfiniteHistoryItem(value: unknown): value is InfiniteHistoryItem {
  return (
    isDynamicRecord(value) &&
    isCount(value.at) &&
    isBoundedString(value.mode, 32) &&
    isBoolean(value.ok) &&
    (value.ip === undefined || isBoundedString(value.ip, ID_LIMIT))
  );
}

export function isInfiniteHistoryList(value: unknown): value is InfiniteHistoryItem[] {
  return isValueArray(value) && value.length <= 200 && value.every(isInfiniteHistoryItem);
}

export function isInfiniteHistory(value: unknown): value is { ok: true; history: InfiniteHistoryItem[] } {
  return isDynamicRecord(value) && value.ok === true && isInfiniteHistoryList(value.history);
}

export function isInfiniteDiagnostics(value: unknown): value is { ok: true; result: string } {
  return isDynamicRecord(value) && value.ok === true && isBoundedString(value.result, DIAGNOSTICS_LIMIT);
}

export function isInfiniteOutcome(value: unknown): value is InfiniteOutcome & DynamicRecord {
  if (!isDynamicRecord(value) || !isBoolean(value.ok)) return false;
  if (value.message !== undefined && !isBoundedString(value.message, MESSAGE_LIMIT)) return false;
  if (value.ip !== undefined && !isBoundedString(value.ip, ID_LIMIT)) return false;
  if (value.proxy !== undefined && !isBoundedString(value.proxy, URL_LIMIT)) return false;
  if (value.tried !== undefined && !isCount(value.tried)) return false;
  if (value.stopped !== undefined && !isBoolean(value.stopped)) return false;
  if (value.stopGeneration !== undefined && !isCount(value.stopGeneration)) return false;
  if (value.instanceId !== undefined && !isBoundedString(value.instanceId, ID_LIMIT)) return false;
  return true;
}

export function isInfiniteCheckIpResult(value: unknown): value is InfiniteCheckIpResult {
  return (
    isDynamicRecord(value) &&
    isBoolean(value.ok) &&
    (value.ip === undefined || isBoundedString(value.ip, ID_LIMIT)) &&
    (value.message === undefined || isBoundedString(value.message, MESSAGE_LIMIT))
  );
}

export function isInfiniteProviders(value: unknown): value is InfiniteProviders {
  if (!isDynamicRecord(value) || value.ok !== true) return false;
  return (
    isBoolean(value.deepai) &&
    isBoolean(value.deepaiKey) &&
    isBoolean(value.deepaiKeyVaulted) &&
    isBoolean(value.omniroute) &&
    isBoolean(value.omnirouteKey) &&
    isBoolean(value.omnirouteKeyVaulted) &&
    isBoundedString(value.omnirouteUrl, URL_LIMIT) &&
    isBoundedString(value.vaultService, 128)
  );
}

export function isInfiniteSaveProvidersResult(value: unknown): value is InfiniteSaveProvidersResult {
  return (
    isDynamicRecord(value) &&
    value.ok === true &&
    isBoolean(value.vaultBacked) &&
    isBoundedString(value.vaultService, 128) &&
    isBoundedString(value.message, MESSAGE_LIMIT)
  );
}

function isPresetRef(value: unknown): value is InfiniteAgentPreset {
  return (
    isDynamicRecord(value) &&
    isBoundedString(value.id, 160) &&
    isBoundedString(value.name, INFINITE_AGENTS_MAX_NAME) &&
    isCount(value.length)
  );
}

export function isInfiniteAgentsState(value: unknown): value is InfiniteAgentsState {
  return (
    isDynamicRecord(value) &&
    isBoolean(value.enabled) &&
    isBoolean(value.custom) &&
    isBoundedString(value.content, INFINITE_AGENTS_MAX_CONTENT) &&
    isBoundedString(value.default, INFINITE_AGENTS_MAX_CONTENT) &&
    isCount(value.max) &&
    isCount(value.maxPresets) &&
    isBoundedString(value.file, PATH_LIMIT) &&
    isBoundedString(value.localFolder, PATH_LIMIT) &&
    isBoundedString(value.active, 160) &&
    isValueArray(value.bundled) &&
    value.bundled.length <= 100 &&
    value.bundled.every(isPresetRef) &&
    isValueArray(value.presets) &&
    value.presets.length <= INFINITE_AGENTS_MAX_PRESETS &&
    value.presets.every(isPresetRef)
  );
}

export function isInfiniteAgentsPresetContent(value: unknown): value is { ok: true; content: string } {
  return isDynamicRecord(value) && value.ok === true && isBoundedString(value.content, INFINITE_AGENTS_MAX_CONTENT);
}

export function isInfiniteAgentsContentInput(value: unknown): value is { content: string } {
  return isDynamicRecord(value) && isBoundedString(value.content, INFINITE_AGENTS_MAX_CONTENT);
}

export function isInfiniteAgentsPresetInput(value: unknown): value is { name: string; content: string } {
  return (
    isDynamicRecord(value) &&
    isString(value.name) &&
    value.name.length <= INFINITE_AGENTS_MAX_NAME &&
    isBoundedString(value.content, INFINITE_AGENTS_MAX_CONTENT)
  );
}

export function isInfiniteSaveProvidersInput(value: unknown): value is InfiniteSaveProvidersInput {
  return (
    isDynamicRecord(value) &&
    isBoundedString(value.deepaiKey, 8_192) &&
    isBoundedString(value.omnirouteUrl, URL_LIMIT) &&
    isBoundedString(value.omnirouteKey, 8_192) &&
    isBoolean(value.refreshOmni)
  );
}
