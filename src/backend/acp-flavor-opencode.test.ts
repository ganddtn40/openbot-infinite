import { describe, expect, it } from "vitest";
import { resumesAfterLimit } from "./acp-client";
import { HERMES_ACP_FLAVOR } from "./acp-flavor";
import { isOpenCodeRetryUpdate, OPENCODE_ACP_FLAVOR } from "./acp-flavor-opencode";

function retryUpdate(retry: unknown, sessionUpdate = "session_info_update") {
  return { sessionUpdate, _meta: { "opencode/retry": retry } };
}

describe("OpenCode retry updates", () => {
  it("does not treat a provider transport retry as model progress", () => {
    const retry = { attempt: 1, error: { type: "provider.transport", message: "fetch failed" } };
    expect(isOpenCodeRetryUpdate(retryUpdate(retry))).toBe(true);
  });

  it("recognizes retry recovery and rejects non-retry updates", () => {
    expect(isOpenCodeRetryUpdate(retryUpdate(null))).toBe(true);
    expect(isOpenCodeRetryUpdate(retryUpdate({ attempt: 2 }, "agent_message_chunk"))).toBe(false);
    expect(isOpenCodeRetryUpdate({ sessionUpdate: "session_info_update" })).toBe(false);
  });
});

describe("OpenCode limit continuation", () => {
  it("accepts the synthetic continuation after a usage-limit failure only", () => {
    expect(OPENCODE_ACP_FLAVOR.resumesAfterLimit).toBe(true);
    expect(resumesAfterLimit(OPENCODE_ACP_FLAVOR, "failed", "usage_limit")).toBe(true);
    expect(resumesAfterLimit(OPENCODE_ACP_FLAVOR, "failed", "rate_limit")).toBe(false);
    expect(resumesAfterLimit(OPENCODE_ACP_FLAVOR, "completed", "usage_limit")).toBe(false);
    expect(resumesAfterLimit(HERMES_ACP_FLAVOR, "failed", "usage_limit")).toBe(false);
  });
});
