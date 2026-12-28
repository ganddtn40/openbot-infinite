import {
  decodeInfiniteOptionsPatch,
  type InfiniteAgentsContentInput,
  type InfiniteAgentsPresetInput,
  type InfiniteMode,
  type InfiniteSaveProvidersInput,
  isInfiniteAgentsContentInput,
  isInfiniteAgentsPresetInput,
  isInfiniteMode,
  isInfiniteSaveProvidersInput,
} from "@openbot/contracts/ipc";
import type { InfiniteService } from "../infinite-service";
import { handler, type IpcGroupHandlers, payloadHandler } from "./define-ipc-group";

export interface InfiniteIpcDependencies {
  infinite: Pick<
    InfiniteService,
    | "snapshot"
    | "tokens"
    | "setOptions"
    | "setAutoRoute"
    | "resetDefaults"
    | "setMode"
    | "newIp"
    | "fixConnection"
    | "cancel"
    | "stopForever"
    | "checkIp"
    | "clearBurned"
    | "history"
    | "diagnostics"
    | "providers"
    | "saveProviders"
    | "deepAiLogin"
    | "agentsMd"
    | "setAgentsEnabled"
    | "setAgentsContent"
    | "resetAgentsContent"
    | "saveAgentsPreset"
    | "deleteAgentsPreset"
    | "agentsPreset"
  >;
}

function decodeBoolean(value: unknown): boolean {
  if (typeof value !== "boolean") throw new Error("Invalid Infinite input.");
  return value;
}

function decodeMode(value: unknown): InfiniteMode {
  if (!isInfiniteMode(value)) throw new Error("Invalid Infinite mode.");
  return value;
}

function decodePresetId(value: unknown): string {
  if (typeof value !== "string" || value.length === 0 || value.length > 160) {
    throw new Error("Invalid Infinite preset id.");
  }
  return value;
}

function decodeAgentsContent(value: unknown): InfiniteAgentsContentInput {
  if (!isInfiniteAgentsContentInput(value)) throw new Error("Invalid Infinite instructions.");
  return { content: value.content };
}

function decodeAgentsPreset(value: unknown): InfiniteAgentsPresetInput {
  if (!isInfiniteAgentsPresetInput(value)) throw new Error("Invalid Infinite preset.");
  return { name: value.name, content: value.content };
}

function decodeSaveProviders(value: unknown): InfiniteSaveProvidersInput {
  if (!isInfiniteSaveProvidersInput(value)) throw new Error("Invalid provider settings.");
  return {
    deepaiKey: value.deepaiKey,
    omnirouteUrl: value.omnirouteUrl,
    omnirouteKey: value.omnirouteKey,
    refreshOmni: value.refreshOmni,
  };
}

export function infiniteIpcHandlers({ infinite }: InfiniteIpcDependencies): Pick<IpcGroupHandlers, "infinite"> {
  return {
    infinite: {
      snapshot: handler(() => infinite.snapshot()),
      tokens: handler(() => infinite.tokens()),
      setOptions: payloadHandler(decodeInfiniteOptionsPatch, (patch) => infinite.setOptions(patch)),
      setAutoRoute: payloadHandler(decodeBoolean, (on) => infinite.setAutoRoute(on)),
      resetDefaults: handler(() => infinite.resetDefaults()),
      setMode: payloadHandler(decodeMode, (mode) => infinite.setMode(mode)),
      newIp: handler(() => infinite.newIp()),
      fixConnection: handler(() => infinite.fixConnection()),
      cancel: handler(() => infinite.cancel()),
      stopForever: handler(() => infinite.stopForever()),
      checkIp: handler(() => infinite.checkIp()),
      clearBurned: handler(() => infinite.clearBurned()),
      history: handler(() => infinite.history()),
      diagnostics: handler(() => infinite.diagnostics()),
      providers: handler(() => infinite.providers()),
      saveProviders: payloadHandler(decodeSaveProviders, (input) => infinite.saveProviders(input)),
      deepAiLogin: handler(() => infinite.deepAiLogin()),
      agentsMd: handler(() => infinite.agentsMd()),
      setAgentsEnabled: payloadHandler(decodeBoolean, (enabled) => infinite.setAgentsEnabled(enabled)),
      setAgentsContent: payloadHandler(decodeAgentsContent, (input) => infinite.setAgentsContent(input)),
      resetAgentsContent: handler(() => infinite.resetAgentsContent()),
      saveAgentsPreset: payloadHandler(decodeAgentsPreset, (input) => infinite.saveAgentsPreset(input)),
      deleteAgentsPreset: payloadHandler(decodePresetId, (id) => infinite.deleteAgentsPreset(id)),
      agentsPreset: payloadHandler(decodePresetId, (id) => infinite.agentsPreset(id)),
    },
  };
}
