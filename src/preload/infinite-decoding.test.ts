import { describe, expect, it } from "vitest";
import {
  decodeInfiniteDiagnostics,
  decodeInfiniteHistory,
  decodeInfiniteOutcome,
  decodeInfiniteStatus,
  decodeInfiniteTokens,
} from "./infinite-decoding";

const options = {
  auto: true,
  country: "",
  custom: "",
  attempts: 15,
  rotateUrl: "",
  vpnLocations: "",
  socks: "",
  warpEngine: "auto",
  burned: 0,
  autoRoute: true,
  warpStable: false,
  failClosed: false,
  chainProxiesViaWarp: false,
  rotateForever: false,
  autoResumeGoal: false,
};

const status = {
  ok: true,
  mode: "AUTO",
  active: "wireproxy",
  ip: "203.0.113.9",
  proxy: null,
  rotating: false,
  recovering: false,
  burned: 0,
  warp: true,
  warp_direct: true,
  tor: false,
  routes: { wireproxy: true, tor: true, psiphon: false, lantern: false, mullvad: false, windscribe: false },
  gate: "http://127.0.0.1:18120",
  control: "http://127.0.0.1:18130",
  options,
  message: "",
  blocked: false,
  attempt: null,
  budget: null,
  forever: false,
  statusIp: null,
  stopped: false,
  stopGeneration: 0,
  instanceId: "sidecar-1",
  controlProtocol: 2,
};

const counts = { input: 10, output: 20, reasoning: 5, cacheRead: 1, cacheWrite: 2, total: 38 };

describe("infinite payloads at the desktop boundary", () => {
  it("accepts a sidecar status frame and rejects a stale protocol", () => {
    expect(decodeInfiniteStatus(status)).toEqual(status);
    expect(() => decodeInfiniteStatus({ ...status, controlProtocol: 1 })).toThrow();
    expect(() => decodeInfiniteStatus({ ...status, routes: null })).toThrow();
    expect(() => decodeInfiniteStatus({ ...status, options: { ...options, attempts: 0 } })).toThrow();
  });

  it("bounds token history and exit tables", () => {
    const tokens = {
      ok: true,
      allTime: counts,
      ip: "203.0.113.9",
      ipTokens: counts,
      ipCount: 1,
      limitEvents: [],
      openLimitEvents: 0,
      latestRecoveryMs: null,
      avgRecoveryMs: null,
      perExit: [{ ip: "203.0.113.9", ok: 1, total: 1, successRate: 1 }],
    };
    expect(decodeInfiniteTokens(tokens)).toEqual(tokens);
    const event = { at: 1, sessionID: "s1", kind: "rate", recoveredAt: null, recoveryMs: null };
    expect(() => decodeInfiniteTokens({ ...tokens, limitEvents: Array(201).fill(event) })).toThrow();
    expect(() => decodeInfiniteTokens({ ...tokens, allTime: { ...counts, total: -1 } })).toThrow();
  });

  it("keeps outcome, history and diagnostics frames strict", () => {
    expect(decodeInfiniteOutcome({ ok: false, message: "busy" })).toEqual({ ok: false, message: "busy" });
    expect(() => decodeInfiniteOutcome({ ok: "yes" })).toThrow();
    expect(decodeInfiniteHistory([{ at: 1, mode: "AUTO", ok: true }])).toHaveLength(1);
    expect(() => decodeInfiniteHistory([{ at: 1, mode: "AUTO", ok: true, ip: 5 }])).toThrow();
    expect(decodeInfiniteDiagnostics({ ok: true, result: "line" })).toEqual({ ok: true, result: "line" });
    expect(() => decodeInfiniteDiagnostics({ ok: true, result: 5 })).toThrow();
  });
});
