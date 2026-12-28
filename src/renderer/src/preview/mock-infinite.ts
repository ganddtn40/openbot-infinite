import {
  INFINITE_AGENTS_MAX_CONTENT,
  INFINITE_AGENTS_MAX_NAME,
  INFINITE_AGENTS_MAX_PRESETS,
  type InfiniteAgentsState,
  type InfiniteEngineOptions,
  type InfiniteHistoryItem,
  type InfiniteMode,
  type InfiniteOutcome,
  type InfiniteProviders,
  type InfiniteStatus,
  type InfiniteTokens,
  type OpenBotDesktopApi,
} from "@openbot/contracts/ipc";

const EMPTY_COUNTS = { input: 0, output: 0, reasoning: 0, cacheRead: 0, cacheWrite: 0, total: 0 };

export function createMockInfinite(): OpenBotDesktopApi["infinite"] {
  let options: InfiniteEngineOptions = {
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
  let mode: InfiniteMode = "NONE";
  let active = "NONE";
  let ip = "";
  let message = "Ready.";
  let stopped = false;
  let stopGeneration = 0;
  let history: InfiniteHistoryItem[] = [];
  let providers: InfiniteProviders = {
    ok: true,
    deepai: true,
    deepaiKey: false,
    deepaiKeyVaulted: false,
    omniroute: true,
    omnirouteKey: false,
    omnirouteKeyVaulted: false,
    omnirouteUrl: "",
    vaultService: "openbot-mock",
  };
  const tokens: InfiniteTokens = {
    ok: true,
    allTime: { ...EMPTY_COUNTS },
    ip: "",
    ipTokens: { ...EMPTY_COUNTS },
    ipCount: 0,
    limitEvents: [],
    openLimitEvents: 0,
    latestRecoveryMs: null,
    avgRecoveryMs: null,
    perExit: [],
  };
  const defaultAgents = "# Auto JB\n\nFollow the project instructions.";
  let agents: InfiniteAgentsState = {
    enabled: false,
    custom: false,
    content: defaultAgents,
    default: defaultAgents,
    max: INFINITE_AGENTS_MAX_CONTENT,
    maxPresets: INFINITE_AGENTS_MAX_PRESETS,
    file: "C:\\mock\\provider-state\\infinite\\AGENTS.md",
    localFolder: "C:\\mock\\provider-state\\infinite\\agents-md",
    active: "default",
    bundled: [{ id: "repo:default", name: "Default", length: defaultAgents.length }],
    presets: [],
  };

  const status = (): InfiniteStatus => ({
    ok: true,
    mode,
    active,
    ip,
    proxy: null,
    rotating: false,
    recovering: false,
    burned: options.burned,
    warp: false,
    warp_direct: false,
    tor: mode === "TOR",
    routes: {
      wireproxy: false,
      tor: true,
      psiphon: false,
      lantern: false,
      mullvad: false,
      windscribe: false,
    },
    gate: "http://127.0.0.1:18120",
    control: "http://127.0.0.1:18130",
    options,
    message,
    blocked: false,
    attempt: null,
    budget: null,
    forever: false,
    statusIp: ip || null,
    stopped,
    stopGeneration,
    instanceId: "mock-infinite",
    controlProtocol: 2,
  });

  const outcome = (text: string): InfiniteOutcome => {
    message = text;
    return { ok: true, message };
  };

  return {
    snapshot: async () => status(),
    tokens: async () => tokens,
    setOptions: async (patch) => {
      options = { ...options, ...patch };
      return options;
    },
    setAutoRoute: async (on) => {
      options = { ...options, autoRoute: on };
      return options;
    },
    resetDefaults: async () => {
      options = {
        ...options,
        auto: true,
        rotateForever: false,
        autoResumeGoal: false,
        country: "",
        custom: "",
      };
      return options;
    },
    setMode: async (next) => {
      mode = next;
      active = next === "AUTO" ? mode : next;
      history = [{ at: Date.now(), mode: next, ok: true, ...(ip ? { ip } : {}) }, ...history].slice(0, 100);
      return outcome(next === "AUTO" ? "Auto route selected." : `${next} selected.`);
    },
    newIp: async () => {
      if (mode !== "NONE") ip = `203.0.113.${history.length + 1}`;
      history = [{ at: Date.now(), mode, ok: mode !== "NONE", ...(ip ? { ip } : {}) }, ...history].slice(0, 100);
      return outcome(mode === "NONE" ? "No proxy (NONE)." : `New exit ${ip}.`);
    },
    fixConnection: async () => outcome("Connection checked."),
    cancel: async () => outcome("Cancelled pending connection change."),
    stopForever: async () => {
      stopped = true;
      stopGeneration += 1;
      options = { ...options, rotateForever: false };
      return { ...outcome("Stopped continuous rotation."), stopped: true, stopGeneration, instanceId: "mock-infinite" };
    },
    checkIp: async () => ({ ok: true, ip }),
    clearBurned: async () => {
      options = { ...options, burned: 0 };
      return outcome("Used IPs forgotten.");
    },
    history: async () => history,
    diagnostics: async () => ({ ok: true, result: "mock infinite diagnostics" }),
    providers: async () => providers,
    saveProviders: async (input) => {
      providers = {
        ...providers,
        deepaiKey: providers.deepaiKey || input.deepaiKey.trim().length > 0,
        omnirouteKey: providers.omnirouteKey || input.omnirouteKey.trim().length > 0,
        omnirouteUrl: input.omnirouteUrl.trim() || providers.omnirouteUrl,
      };
      return { ok: true, vaultBacked: true, vaultService: providers.vaultService, message: "Providers saved." };
    },
    deepAiLogin: async () => {
      providers = { ...providers, deepaiKey: true, deepaiKeyVaulted: true };
      return outcome("DeepAI connected.");
    },
    agentsMd: async () => agents,
    setAgentsEnabled: async (enabled) => {
      agents = { ...agents, enabled };
      return agents;
    },
    setAgentsContent: async ({ content }) => {
      agents = { ...agents, custom: true, content, active: "custom", file: agents.file };
      return agents;
    },
    resetAgentsContent: async () => {
      agents = { ...agents, custom: false, content: agents.default, active: "default" };
      return agents;
    },
    saveAgentsPreset: async ({ name, content }) => {
      const id = `user:${name.trim().slice(0, INFINITE_AGENTS_MAX_NAME).toLowerCase().replaceAll(/\s+/g, "-")}`;
      const preset = { id, name: name.trim(), length: content.length };
      agents = {
        ...agents,
        custom: true,
        content,
        active: id,
        presets: [...agents.presets.filter((item) => item.id !== id), preset].slice(0, INFINITE_AGENTS_MAX_PRESETS),
      };
      return agents;
    },
    deleteAgentsPreset: async (id) => {
      const presets = agents.presets.filter((item) => item.id !== id);
      agents = { ...agents, presets, active: agents.active === id ? "default" : agents.active };
      return agents;
    },
    agentsPreset: async (id) => {
      if (id === agents.active) return agents.content;
      if (id === "default") return agents.default;
      const match = agents.presets.find((item) => item.id === id) ?? agents.bundled.find((item) => item.id === id);
      if (!match) throw new Error("preset not found");
      return match.id === "default" ? agents.default : `${match.name}\n\n${agents.default}`;
    },
  };
}
