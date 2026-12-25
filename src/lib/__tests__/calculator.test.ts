import { describe, expect, it } from "vitest";
import { createDefaultState, PROJECT_PRESETS } from "../../data/presets";
import {
  calculateEstimate,
  convertHourlyRate,
  formatMoney,
  formatMoneyRange,
  formatWeeksRange,
  splitMilestones,
} from "../calculator";

describe("calculator", () => {
  it("computes hours, weeks, budget, and exact milestone sums for default webapp preset", () => {
    const state = createDefaultState("webapp", "ru", "USD");
    const summary = calculateEstimate(state);

    expect(summary.minHours).toBeGreaterThan(0);
    expect(summary.maxHours).toBeGreaterThanOrEqual(summary.minHours);
    expect(summary.minBudget).toBe(summary.minHours * state.hourlyRate);
    expect(summary.maxBudget).toBe(summary.maxHours * state.hourlyRate);
    expect(summary.minWeeks).toBeGreaterThanOrEqual(0.5);
    expect(summary.maxWeeks).toBeGreaterThanOrEqual(summary.minWeeks);

    const minMilestoneSum = summary.milestones.reduce((acc, m) => acc + m.minAmount, 0);
    const maxMilestoneSum = summary.milestones.reduce((acc, m) => acc + m.maxAmount, 0);
    expect(minMilestoneSum).toBe(summary.minBudget);
    expect(maxMilestoneSum).toBe(summary.maxBudget);
  });

  it("applies complexity and urgency multipliers accurately", () => {
    const base = createDefaultState("landing", "en", "USD");
    const standardSummary = calculateEstimate(base);

    const mvpRelaxed = calculateEstimate({
      ...base,
      complexity: "mvp",
      urgency: "relaxed",
    });
    const enterpriseRush = calculateEstimate({
      ...base,
      complexity: "enterprise",
      urgency: "rush",
    });

    expect(mvpRelaxed.minHours).toBeLessThan(standardSummary.minHours);
    expect(mvpRelaxed.minBudget).toBeLessThan(standardSummary.minBudget);
    expect(enterpriseRush.maxHours).toBeGreaterThan(standardSummary.maxHours);
    expect(enterpriseRush.maxBudget).toBeGreaterThan(standardSummary.maxBudget);
    expect(enterpriseRush.effectiveHourlyRate).toBeGreaterThan(standardSummary.effectiveHourlyRate);
  });

  it("includes custom line items in effort and budget", () => {
    const base = createDefaultState("bot", "ru", "EUR");
    const withoutCustom = calculateEstimate(base);
    const withCustom = calculateEstimate({
      ...base,
      customItems: [
        { id: "c1", title: "Legacy CSV import", hours: 10 },
        { id: "c2", title: "Webhook logging", hours: 5 },
      ],
    });

    expect(withCustom.minHours - withoutCustom.minHours).toBe(15);
    expect(withCustom.maxHours - withoutCustom.maxHours).toBe(15);
    expect(withCustom.minBudget - withoutCustom.minBudget).toBe(15 * base.hourlyRate);
  });

  it("converts hourly rates across USD, EUR, BYN, and RUB with clamping", () => {
    const byn = convertHourlyRate(35, "USD", "BYN");
    expect(byn).toBeGreaterThan(90);
    expect(byn).toBeLessThan(150);

    const rub = convertHourlyRate(35, "USD", "RUB");
    expect(rub).toBeGreaterThan(2500);
    expect(rub).toBeLessThan(4000);

    const clampedLow = convertHourlyRate(0, "USD", "USD");
    expect(clampedLow).toBe(5);

    const clampedHigh = convertHourlyRate(999999, "USD", "EUR");
    expect(clampedHigh).toBe(500);
  });

  it("splits milestones 30/40/30 with zero rounding drift on odd totals", () => {
    for (const [min, max] of [
      [1, 1],
      [101, 333],
      [999, 1499],
      [12345, 67891],
    ]) {
      const ms = splitMilestones(min, max);
      expect(ms).toHaveLength(3);
      expect(ms.map((m) => m.percent)).toEqual([30, 40, 30]);
      expect(ms.reduce((s, m) => s + m.minAmount, 0)).toBe(min);
      expect(ms.reduce((s, m) => s + m.maxAmount, 0)).toBe(max);
    }
  });

  it("handles all four presets with zero selected modules gracefully", () => {
    for (const presetId of Object.keys(PROJECT_PRESETS) as Array<keyof typeof PROJECT_PRESETS>) {
      const state = { ...createDefaultState(presetId, "en", "USD"), selectedModuleIds: [] };
      const summary = calculateEstimate(state);
      expect(summary.minHours).toBe(PROJECT_PRESETS[presetId].baseMinHours);
      expect(summary.maxHours).toBe(PROJECT_PRESETS[presetId].baseMaxHours);
    }
  });

  it("formats currency and week ranges cleanly in RU and EN", () => {
    expect(formatMoney(1200, "USD", "en")).toBe("$1,200");
    expect(formatMoney(1200, "BYN", "ru")).toContain("BYN");
    expect(formatMoneyRange(500, 500, "EUR", "en")).toBe("€500");
    expect(formatMoneyRange(500, 800, "EUR", "en")).toBe("€500 – €800");
    expect(formatWeeksRange(2, 3.5, "en")).toBe("2–3.5");
  });
});
