import { describe, expect, it } from "vitest";
import { createDefaultState } from "../../data/presets";
import { calculateEstimate } from "../calculator";
import { buildBriefJson, buildBriefMarkdown, makeSafeFilename } from "../exporter";

describe("exporter", () => {
  it("generates structured Markdown with scope, milestones, and deliverables", () => {
    const state = {
      ...createDefaultState("webapp", "en", "USD"),
      customItems: [{ id: "c1", title: "Audit log", hours: 6 }],
    };
    const summary = calculateEstimate(state);
    const md = buildBriefMarkdown(state, summary, "en");

    expect(md).toContain(`# ${state.brief.projectName}`);
    expect(md).toContain("Audit log (6 h)");
    expect(md).toContain("30%");
    expect(md).toContain("40%");
    expect(md).toContain("Deliverables");
  });

  it("generates valid JSON export matching calculated summary", () => {
    const state = createDefaultState("bot", "ru", "BYN");
    const summary = calculateEstimate(state);
    const parsed = JSON.parse(buildBriefJson(state, summary, "ru"));

    expect(parsed.generator).toBe("ScopeCraft");
    expect(parsed.pricing.currency).toBe("BYN");
    expect(parsed.estimate.minBudget).toBe(summary.minBudget);
    expect(parsed.estimate.maxBudget).toBe(summary.maxBudget);
  });

  it("sanitizes filenames safely across Latin and Cyrillic", () => {
    expect(makeSafeFilename("Northlight Studio / v2!", "md")).toBe("northlight-studio-v2.md");
    expect(makeSafeFilename("Промо-сайт «Северный Свет»", "json")).toBe(
      "промо-сайт-северный-свет.json"
    );
    expect(makeSafeFilename("   !!!   ", "md")).toBe("scopecraft-brief.md");
  });
});
