import { Effect } from "effect";
import { describe, expect, it } from "vitest";
import type { AgentStore } from "../agent-store";
import { UsageLimitGate } from "./usage-limit-gate";

function gateFor(providers: readonly ("opencode" | "codex")[]) {
  const agents = providers.map((provider, index) => ({
    id: `agent-${index}`,
    provider,
    model: "shared-model",
  }));
  const released: string[] = [];
  const gate = new UsageLimitGate({
    // biome-ignore lint/nursery/noUnsafeTypeAssertion: test double exposes only the store read the gate uses.
    store: { list: () => agents } as unknown as AgentStore,
    hooks: {
      emit: () => {},
      emitRuntimeSnapshot: () => {},
      scheduleDrain: () => {},
      readUsage: () => Effect.succeed(null),
      held: () => Effect.void,
      waits: () => true,
      paused: () => Effect.void,
      sharedModels: () => [],
      released: (limit) =>
        Effect.sync(() => {
          released.push(limit.provider);
        }),
      signInCoversAccount: () => false,
      readsUsage: () => false,
      offeredNoMore: () => {},
    },
  });
  return { gate, released };
}

describe("UsageLimitGate.providerRecovered", () => {
  it("releases IP-scoped limits for one provider only", async () => {
    const { gate, released } = gateFor(["opencode", "codex"]);
    const opencode = { provider: "opencode" as const, accountId: null, model: "shared-model" };
    const codex = { provider: "codex" as const, accountId: null, model: "shared-model" };
    try {
      await Effect.runPromise(gate.reached("agent-0", null, "shared-model", opencode));
      await Effect.runPromise(gate.reached("agent-1", null, "shared-model", codex));
      expect(gate.isLimited(opencode)).toBe(true);
      expect(gate.isLimited(codex)).toBe(true);

      await Effect.runPromise(gate.providerRecovered("opencode"));

      expect(gate.isLimited(opencode)).toBe(false);
      expect(gate.isLimited(codex)).toBe(true);
      expect(released).toEqual(["opencode"]);
    } finally {
      await Effect.runPromise(gate.dispose());
    }
  });
});
