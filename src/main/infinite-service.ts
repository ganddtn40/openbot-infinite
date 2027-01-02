import { type ChildProcess, execFileSync, spawn } from "node:child_process";
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { connect } from "node:net";
import { join } from "node:path";
import {
  type InfiniteAgentsContentInput,
  type InfiniteAgentsPresetInput,
  type InfiniteAgentsState,
  type InfiniteCheckIpResult,
  type InfiniteDiagnostics,
  type InfiniteEngineOptions,
  type InfiniteHistoryItem,
  type InfiniteMode,
  type InfiniteOptionsPatch,
  type InfiniteOutcome,
  type InfiniteProviders,
  type InfiniteSaveProvidersInput,
  type InfiniteSaveProvidersResult,
  type InfiniteStatus,
  type InfiniteTokens,
  isInfiniteAgentsPresetContent,
  isInfiniteAgentsState,
  isInfiniteCheckIpResult,
  isInfiniteDiagnostics,
  isInfiniteEngineOptions,
  isInfiniteHistory,
  isInfiniteOutcome,
  isInfiniteProviders,
  isInfiniteSaveProvidersResult,
  isInfiniteStatus,
  isInfiniteTokens,
} from "@openbot/contracts/ipc";
import type { DynamicRecord } from "@openbot/contracts/runtime-values";
import { sourceText } from "@openbot/i18n/source";

const DEFAULT_BASE_URL = "http://127.0.0.1:18130";
const CONTROL_PROTOCOL = 3;
const TOKEN_PATTERN = /^[0-9a-f]{64}$/;
const REQUEST_TIMEOUT_MS = 30_000;
const LOGIN_TIMEOUT_MS = 320_000;
const HEALTH_TIMEOUT_MS = 1_000;
const STARTUP_POLL_MS = 150;
const STARTUP_DEADLINE_MS = 20_000;
const GRACE_DEADLINE_MS = 1_500;
const RELEASE_DEADLINE_MS = 4_000;
const SOCKET_PROBE_MS = 400;
// Written by the OpenCode Infinite plugin after a successful exit rotation (same name in
// infinite-plugin/index.ts).
const ROTATION_MARKER = "rotation-ok";
const ROTATION_POLL_MS = 1_000;

type FetchLike = (input: string, init?: RequestInit) => Promise<Response>;
type SpawnLike = (command: string, args: string[], options: SpawnOptions) => ChildProcess;
type ExecFileLike = typeof execFileSync;

interface SpawnOptions {
  env: NodeJS.ProcessEnv;
  stdio: "ignore";
  windowsHide: boolean;
  detached: boolean;
}

export interface InfiniteServiceOptions {
  stateDir: string;
  binary: () => string | null;
  baseUrl?: string;
  fetch?: FetchLike;
  spawnProcess?: SpawnLike;
  execFile?: ExecFileLike;
  platform?: NodeJS.Platform;
  pollMs?: number;
  startupMs?: number;
  graceMs?: number;
  releaseMs?: number;
  now?: () => number;
  onRotated?: () => void;
  markerPollMs?: number;
}

function isRecord(value: unknown): value is DynamicRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isStateEnvelope(value: unknown): value is { ok: true; state: InfiniteAgentsState } {
  return isRecord(value) && value.ok === true && isInfiniteAgentsState(value.state);
}

function isOptionsEnvelope(value: unknown): value is { ok: true; options: InfiniteEngineOptions } {
  return isRecord(value) && value.ok === true && isInfiniteEngineOptions(value.options);
}

function isInfiniteSidecarName(name: string): boolean {
  const base = name.trim().replace(/^"|"$/g, "").split(/[\\/]/).pop()?.toLowerCase() ?? "";
  return base === "infinite-sidecar" || base === "infinite-sidecar.exe";
}

export class InfiniteService {
  private readonly stateDir: string;
  private readonly binary: () => string | null;
  private readonly baseUrl: string;
  private readonly fetchFn: FetchLike;
  private readonly spawnProcess: SpawnLike;
  private readonly execFile: ExecFileLike;
  private readonly platform: NodeJS.Platform;
  private readonly pollMs: number;
  private readonly startupMs: number;
  private readonly graceMs: number;
  private readonly releaseMs: number;
  private readonly now: () => number;
  private readonly onRotated: (() => void) | undefined;
  private readonly markerPollMs: number;
  private child: ChildProcess | null = null;
  private starting: Promise<void> | null = null;
  private stopped = false;
  private rotationTimer: ReturnType<typeof setInterval> | null = null;
  private lastMarker: string | null = null;

  constructor(options: InfiniteServiceOptions) {
    this.stateDir = options.stateDir;
    this.binary = options.binary;
    this.baseUrl = (options.baseUrl ?? DEFAULT_BASE_URL).replace(/\/+$/, "");
    this.fetchFn = options.fetch ?? ((input, init) => fetch(input, init));
    this.spawnProcess = options.spawnProcess ?? ((command, args, spawnOptions) => spawn(command, args, spawnOptions));
    this.execFile = options.execFile ?? execFileSync;
    this.platform = options.platform ?? process.platform;
    this.pollMs = options.pollMs ?? STARTUP_POLL_MS;
    this.startupMs = options.startupMs ?? STARTUP_DEADLINE_MS;
    this.graceMs = options.graceMs ?? GRACE_DEADLINE_MS;
    this.releaseMs = options.releaseMs ?? RELEASE_DEADLINE_MS;
    this.now = options.now ?? Date.now;
    this.onRotated = options.onRotated;
    this.markerPollMs = options.markerPollMs ?? ROTATION_POLL_MS;
    this.watchRotation();
  }

  private watchRotation(): void {
    if (!this.onRotated) return;
    try {
      mkdirSync(this.stateDir, { recursive: true });
    } catch {}
    this.lastMarker = this.readRotationMarker();
    const timer = setInterval(() => {
      const marker = this.readRotationMarker();
      if (marker === null || marker === this.lastMarker) return;
      this.lastMarker = marker;
      this.onRotated?.();
    }, this.markerPollMs);
    timer.unref?.();
    this.rotationTimer = timer;
  }

  private readRotationMarker(): string | null {
    try {
      return readFileSync(join(this.stateDir, ROTATION_MARKER), "utf8").trim() || null;
    } catch {
      return null;
    }
  }

  async snapshot(): Promise<InfiniteStatus> {
    return this.guard("GET", "/status", isInfiniteStatus);
  }

  async tokens(): Promise<InfiniteTokens> {
    return this.guard("GET", "/tokens", isInfiniteTokens);
  }

  async setOptions(patch: InfiniteOptionsPatch): Promise<InfiniteEngineOptions> {
    const current = await this.guard("GET", "/options", isInfiniteEngineOptions);
    const body: DynamicRecord = { ...current, ...patch };
    const result = await this.guard("POST", "/options", isOptionsEnvelope, body);
    return result.options;
  }

  async setAutoRoute(on: boolean): Promise<InfiniteEngineOptions> {
    await this.call("POST", `/auto-route?on=${on ? 1 : 0}`);
    return this.guard("GET", "/options", isInfiniteEngineOptions);
  }

  async resetDefaults(): Promise<InfiniteEngineOptions> {
    const result = await this.guard("POST", "/defaults", isOptionsEnvelope);
    return result.options;
  }

  async setMode(mode: InfiniteMode): Promise<InfiniteOutcome> {
    return this.guard("POST", `/mode?mode=${encodeURIComponent(mode)}`, isInfiniteOutcome);
  }

  async newIp(): Promise<InfiniteOutcome> {
    const result = await this.guard("POST", "/new-ip", isInfiniteOutcome);
    if (result.ok) this.onRotated?.();
    return result;
  }

  async fixConnection(): Promise<InfiniteOutcome> {
    const result = await this.guard("POST", "/auto-connect", isInfiniteOutcome);
    if (result.ok) this.onRotated?.();
    return result;
  }

  async cancel(): Promise<InfiniteOutcome> {
    return this.guard("POST", "/cancel", isInfiniteOutcome);
  }

  async stopForever(): Promise<InfiniteOutcome> {
    return this.guard("POST", "/stop-forever", isInfiniteOutcome);
  }

  async checkIp(): Promise<InfiniteCheckIpResult> {
    return this.guard("POST", "/check-ip", isInfiniteCheckIpResult);
  }

  async clearBurned(): Promise<InfiniteOutcome> {
    return this.guard("POST", "/clear-burned", isInfiniteOutcome);
  }

  async history(): Promise<InfiniteHistoryItem[]> {
    const result = await this.guard("GET", "/history", isInfiniteHistory);
    return result.history;
  }

  async diagnostics(): Promise<InfiniteDiagnostics> {
    return this.guard("GET", "/diagnostics", isInfiniteDiagnostics);
  }

  async providers(): Promise<InfiniteProviders> {
    return this.guard("GET", "/providers", isInfiniteProviders);
  }

  async saveProviders(input: InfiniteSaveProvidersInput): Promise<InfiniteSaveProvidersResult> {
    return this.guard("POST", "/providers/save", isInfiniteSaveProvidersResult, input);
  }

  async deepAiLogin(): Promise<InfiniteOutcome> {
    return this.guard("POST", "/providers/deepai-login", isInfiniteOutcome, undefined, LOGIN_TIMEOUT_MS);
  }

  async agentsMd(): Promise<InfiniteAgentsState> {
    return this.guard("GET", "/agents-md", isInfiniteAgentsState);
  }

  async setAgentsEnabled(enabled: boolean): Promise<InfiniteAgentsState> {
    const result = await this.guard("POST", `/agents-md/enabled?value=${enabled ? "1" : "0"}`, isStateEnvelope);
    return result.state;
  }

  async setAgentsContent(input: InfiniteAgentsContentInput): Promise<InfiniteAgentsState> {
    const result = await this.guard("POST", "/agents-md/content", isStateEnvelope, { content: input.content });
    return result.state;
  }

  async resetAgentsContent(): Promise<InfiniteAgentsState> {
    const result = await this.guard("POST", "/agents-md/reset", isStateEnvelope);
    return result.state;
  }

  async saveAgentsPreset(input: InfiniteAgentsPresetInput): Promise<InfiniteAgentsState> {
    const result = await this.guard("POST", "/agents-md/preset", isStateEnvelope, {
      name: input.name,
      content: input.content,
    });
    return result.state;
  }

  async deleteAgentsPreset(id: string): Promise<InfiniteAgentsState> {
    const result = await this.guard("POST", `/agents-md/preset/delete?id=${encodeURIComponent(id)}`, isStateEnvelope);
    return result.state;
  }

  async agentsPreset(id: string): Promise<string> {
    const result = await this.guard(
      "GET",
      `/agents-md/preset?id=${encodeURIComponent(id)}`,
      isInfiniteAgentsPresetContent,
    );
    return result.content;
  }

  async dispose(): Promise<void> {
    this.stopped = true;
    if (this.rotationTimer) {
      clearInterval(this.rotationTimer);
      this.rotationTimer = null;
    }
    this.killSpawned();
    const starting = this.starting;
    if (starting) await starting.catch(() => undefined);
    this.killSpawned();
  }

  private async guard<T>(
    method: string,
    route: string,
    is: (value: unknown) => value is T,
    body?: unknown,
    timeoutMs: number = REQUEST_TIMEOUT_MS,
  ): Promise<T> {
    const result = await this.call(method, route, body, timeoutMs);
    if (!is(result)) throw new Error(sourceText("error.infinite.badResponse"));
    return result;
  }

  private async call(
    method: string,
    route: string,
    body?: unknown,
    timeoutMs: number = REQUEST_TIMEOUT_MS,
  ): Promise<DynamicRecord> {
    await this.ensure();
    const token = this.readToken();
    const headers: Record<string, string> = { accept: "application/json", authorization: `Bearer ${token}` };
    let payload: string | undefined;
    if (body !== undefined) {
      headers["content-type"] = "application/json";
      payload = JSON.stringify(body);
    }
    let response: Response;
    try {
      response = await this.fetchFn(`${this.baseUrl}${route}`, {
        method,
        headers,
        ...(payload !== undefined ? { body: payload } : {}),
        signal: AbortSignal.timeout(timeoutMs),
      });
    } catch {
      throw new Error(sourceText("error.infinite.unavailable"));
    }
    let parsed: unknown;
    try {
      const text = await response.text();
      if (text) parsed = JSON.parse(text);
    } catch {
      parsed = undefined;
    }
    const record = isRecord(parsed) ? parsed : null;
    const message = record && typeof record.message === "string" && record.message.trim() ? record.message.trim() : "";
    if (!response.ok || record?.ok === false) {
      throw new Error(message || sourceText("error.infinite.requestFailed", { status: response.status }));
    }
    if (!record) throw new Error(sourceText("error.infinite.badResponse"));
    return record;
  }

  private ensure(): Promise<void> {
    if (this.stopped) return Promise.reject(new Error(sourceText("error.infinite.unavailable")));
    if (!this.starting) {
      this.starting = this.startOnce().finally(() => {
        this.starting = null;
      });
    }
    return this.starting;
  }

  private async startOnce(): Promise<void> {
    if (await this.healthy()) return;
    if (await this.portListening()) {
      const graceEnd = this.now() + this.graceMs;
      while (!this.stopped && this.now() < graceEnd) {
        await this.sleep(this.pollMs);
        if (await this.healthy()) return;
      }
      if (this.stopped) throw new Error(sourceText("error.infinite.unavailable"));
      await this.retireConflicting();
    }
    if (this.stopped) throw new Error(sourceText("error.infinite.unavailable"));
    const binary = this.binary();
    if (!binary || !existsSync(binary)) throw new Error(sourceText("error.infinite.sidecarMissing"));
    mkdirSync(this.stateDir, { recursive: true });
    const child = this.spawnProcess(binary, [], {
      // OPENBOT_ACP=1 keeps the sidecar's watch loop from reading a stale loopback service.json
      // (another OpenCode host) and bypassing the plugin's ACP recovery path.
      env: { ...process.env, INFINITE_STATE_DIR: this.stateDir, OPENBOT_ACP: "1" },
      stdio: "ignore",
      windowsHide: true,
      detached: false,
    });
    this.child = child;
    const state: { spawnError: Error | null } = { spawnError: null };
    child.on("error", (error) => {
      state.spawnError = error instanceof Error ? error : new Error(String(error));
      if (this.child === child) this.child = null;
    });
    child.on("exit", () => {
      if (this.child === child) this.child = null;
    });
    child.unref?.();
    const deadline = this.now() + this.startupMs;
    while (this.now() < deadline) {
      if (this.stopped) {
        this.killChild(child);
        throw new Error(sourceText("error.infinite.unavailable"));
      }
      const spawnError = state.spawnError;
      if (spawnError) throw new Error(sourceText("error.infinite.sidecarFailed", { detail: spawnError.message }));
      if (await this.healthy()) return;
      if (this.child !== child) throw new Error(sourceText("error.infinite.sidecarExited"));
      await this.sleep(this.pollMs);
    }
    this.killChild(child);
    throw new Error(sourceText("error.infinite.sidecarTimeout"));
  }

  private killChild(child: ChildProcess): void {
    if (this.child === child) this.child = null;
    try {
      child.kill();
    } catch {}
  }

  private killSpawned(): void {
    const child = this.child;
    if (!child) return;
    this.child = null;
    try {
      child.kill();
    } catch {}
  }

  private readToken(): string {
    const file = join(this.stateDir, "control.token");
    let token: string;
    try {
      token = readFileSync(file, "utf8").trim();
    } catch {
      throw new Error(sourceText("error.infinite.controlToken"));
    }
    if (!TOKEN_PATTERN.test(token)) throw new Error(sourceText("error.infinite.controlToken"));
    return token;
  }

  private async healthy(): Promise<boolean> {
    let token: string;
    try {
      token = this.readToken();
    } catch {
      return false;
    }
    try {
      const response = await this.fetchFn(`${this.baseUrl}/status`, {
        headers: { accept: "application/json", authorization: `Bearer ${token}` },
        signal: AbortSignal.timeout(HEALTH_TIMEOUT_MS),
      });
      if (!response.ok) return false;
      const body = await response.json();
      return isRecord(body) && body.ok === true && body.controlProtocol === CONTROL_PROTOCOL;
    } catch {
      return false;
    }
  }

  private port(): number {
    const url = new URL(this.baseUrl);
    return Number(url.port || (url.protocol === "https:" ? 443 : 80));
  }

  private portListening(): Promise<boolean> {
    const url = new URL(this.baseUrl);
    return new Promise((resolve) => {
      const socket = connect({ host: url.hostname, port: Number(url.port || 80) });
      let settled = false;
      const finish = (open: boolean) => {
        if (settled) return;
        settled = true;
        socket.destroy();
        resolve(open);
      };
      socket.setTimeout(SOCKET_PROBE_MS, () => finish(false));
      socket.once("connect", () => finish(true));
      socket.once("error", () => finish(false));
    });
  }

  private listenerPidsWindows(): number[] {
    try {
      const out = String(
        this.execFile("netstat", ["-ano", "-p", "tcp"], {
          encoding: "utf8",
          windowsHide: true,
          timeout: 5_000,
        }),
      );
      const endpoint = new RegExp(`:${this.port()}$`);
      const pids: number[] = [];
      for (const line of out.split(/\r?\n/)) {
        const cols = line.trim().split(/\s+/);
        if (cols.length < 5 || cols[0]?.toUpperCase() !== "TCP") continue;
        if (!endpoint.test(cols[1] ?? "")) continue;
        if (!/^(0\.0\.0\.0|\[::\]):0$/.test(cols[2] ?? "")) continue;
        const pid = Number(cols[4]);
        if (Number.isInteger(pid) && pid > 0 && !pids.includes(pid)) pids.push(pid);
      }
      return pids;
    } catch {
      return [];
    }
  }

  private listenerPidsUnix(): number[] {
    try {
      const out = String(
        this.execFile("lsof", ["-nP", `-iTCP:${this.port()}`, "-sTCP:LISTEN", "-t"], {
          encoding: "utf8",
          timeout: 5_000,
        }),
      );
      return out
        .split(/\s+/)
        .map(Number)
        .filter((pid) => Number.isInteger(pid) && pid > 0);
    } catch {
      return [];
    }
  }

  private processName(pid: number): string {
    if (this.platform === "win32") {
      try {
        const out = String(
          this.execFile("tasklist", ["/FI", `PID eq ${pid}`, "/FO", "CSV", "/NH"], {
            encoding: "utf8",
            windowsHide: true,
            timeout: 5_000,
          }),
        );
        const row = out.split(/\r?\n/).find((line) => line.trim().startsWith('"'));
        const match = row ? /^"([^"]+)"/.exec(row.trim()) : null;
        return match?.[1] ?? "";
      } catch {
        return "";
      }
    }
    try {
      return String(
        this.execFile("ps", ["-p", String(pid), "-o", "comm="], { encoding: "utf8", timeout: 5_000 }),
      ).trim();
    } catch {
      return "";
    }
  }

  private killProcess(pid: number): void {
    if (this.platform === "win32") {
      this.execFile("taskkill", ["/PID", String(pid), "/T", "/F"], {
        stdio: "ignore",
        windowsHide: true,
        timeout: 5_000,
      });
    } else {
      process.kill(pid, "SIGTERM");
    }
  }

  private async retireConflicting(): Promise<void> {
    if (!(await this.portListening())) return;
    const pids = this.platform === "win32" ? this.listenerPidsWindows() : this.listenerPidsUnix();
    if (pids.length === 0) throw new Error(sourceText("error.infinite.portBusy", { port: this.port() }));
    const killed: number[] = [];
    for (const pid of pids) {
      const name = this.processName(pid);
      if (!isInfiniteSidecarName(name)) {
        throw new Error(sourceText("error.infinite.portHeld", { name: name || "unknown", pid }));
      }
      try {
        this.killProcess(pid);
        killed.push(pid);
      } catch {}
    }
    const deadline = this.now() + this.releaseMs;
    while (this.now() < deadline) {
      if (!(await this.portListening())) return;
      await this.sleep(this.pollMs);
    }
    throw new Error(
      sourceText("error.infinite.sidecarStale", {
        port: this.port(),
        pids: killed.join(", ") || "?",
      }),
    );
  }

  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
