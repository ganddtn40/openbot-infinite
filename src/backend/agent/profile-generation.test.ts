import { EventEmitter } from "node:events";
import { Effect } from "effect";
import { describe, expect, it } from "vitest";
import { type ProfileCompletionClient, profileCompletion } from "./profile-generation";

function fakeClient(resumesAfterLimit: boolean): ProfileCompletionClient & EventEmitter {
  return Object.assign(new EventEmitter(), {
    resumesAfterLimit,
    respondError: () => {},
  });
}

describe("profile generation usage limits", () => {
  it("waits for the synthetic OpenCode continuation after a limit failure", async () => {
    const client = fakeClient(true);
    const provider = { last: null, causeCode: null, activeThread: null };
    const completion = Effect.runPromise(profileCompletion(client, provider));

    client.emit("notification", {
      method: "error",
      params: { message: "provider.free-limit", causeCode: "usage_limit", willRetry: false },
    });
    client.emit("notification", {
      method: "turn/completed",
      params: { turn: { id: "failed-turn", status: "failed" } },
    });
    client.emit("notification", {
      method: "item/agentMessage/delta",
      params: { itemId: "answer", delta: '{"members":[]}' },
    });
    client.emit("notification", {
      method: "turn/completed",
      params: { turn: { id: "continued-turn", status: "completed" } },
    });

    await expect(completion).resolves.toBe('{"members":[]}');
  });

  it("still fails when the client does not resume after a limit", async () => {
    const client = fakeClient(false);
    const provider = { last: null, causeCode: null, activeThread: null };
    const completion = Effect.runPromise(profileCompletion(client, provider));

    client.emit("notification", {
      method: "error",
      params: { message: "provider.free-limit", causeCode: "usage_limit", willRetry: false },
    });
    client.emit("notification", {
      method: "turn/completed",
      params: { turn: { id: "failed-turn", status: "failed" } },
    });

    await expect(completion).rejects.toThrow();
  });
});
