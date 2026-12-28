import type { WhatsNewRelease } from "@openbot/ui/features/updates/whats-new";
import { describe, expect, it } from "vitest";
import { selectWhatsNewReleases } from "./whats-new-history";

const release = (version: string): WhatsNewRelease => ({
  version,
  date: "2026-12-28",
  notices: [],
  groups: [],
});

describe("selectWhatsNewReleases", () => {
  const releases = ["0.0.7", "0.0.6", "0.0.5", "0.0.4"].map(release);

  it("selects only the chosen version when there is no previous version", () => {
    expect(selectWhatsNewReleases(releases, "0.0.5", null).map((item) => item.version)).toEqual(["0.0.5"]);
  });

  it("selects every version in a range for automatic update notes", () => {
    expect(selectWhatsNewReleases(releases, "0.0.7", "0.0.4").map((item) => item.version)).toEqual([
      "0.0.7",
      "0.0.6",
      "0.0.5",
    ]);
  });
});
