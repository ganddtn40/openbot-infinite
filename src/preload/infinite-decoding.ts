import {
  INFINITE_AGENTS_MAX_CONTENT,
  type InfiniteAgentsState,
  type InfiniteCheckIpResult,
  type InfiniteDiagnostics,
  type InfiniteEngineOptions,
  type InfiniteHistoryItem,
  type InfiniteOutcome,
  type InfiniteProviders,
  type InfiniteSaveProvidersResult,
  type InfiniteStatus,
  type InfiniteTokens,
  isInfiniteAgentsState,
  isInfiniteCheckIpResult,
  isInfiniteDiagnostics,
  isInfiniteEngineOptions,
  isInfiniteHistoryList,
  isInfiniteOutcome,
  isInfiniteProviders,
  isInfiniteSaveProvidersResult,
  isInfiniteStatus,
  isInfiniteTokens,
} from "@openbot/contracts/ipc";
import { guardedDecoder } from "@openbot/contracts/ipc-decoding";

export const decodeInfiniteStatus = guardedDecoder<InfiniteStatus>(isInfiniteStatus, "Infinite status");
export const decodeInfiniteTokens = guardedDecoder<InfiniteTokens>(isInfiniteTokens, "Infinite tokens");
export const decodeInfiniteOptions = guardedDecoder<InfiniteEngineOptions>(isInfiniteEngineOptions, "Infinite options");
export const decodeInfiniteOutcome = guardedDecoder<InfiniteOutcome>(isInfiniteOutcome, "Infinite outcome");
export const decodeInfiniteCheckIp = guardedDecoder<InfiniteCheckIpResult>(
  isInfiniteCheckIpResult,
  "Infinite IP check",
);
export const decodeInfiniteHistory = guardedDecoder<InfiniteHistoryItem[]>(isInfiniteHistoryList, "Infinite history");
export const decodeInfiniteDiagnostics = guardedDecoder<InfiniteDiagnostics>(
  isInfiniteDiagnostics,
  "Infinite diagnostics",
);
export const decodeInfiniteProviders = guardedDecoder<InfiniteProviders>(isInfiniteProviders, "Infinite providers");
export const decodeInfiniteSaveProviders = guardedDecoder<InfiniteSaveProvidersResult>(
  isInfiniteSaveProvidersResult,
  "Infinite provider save",
);
export const decodeInfiniteAgentsState = guardedDecoder<InfiniteAgentsState>(
  isInfiniteAgentsState,
  "Infinite instructions",
);

export function decodeInfinitePresetContent(value: unknown): string {
  if (typeof value !== "string" || value.length > INFINITE_AGENTS_MAX_CONTENT) {
    throw new Error("Invalid Infinite preset.");
  }
  return value;
}
