import { describe, expect, it } from "vitest";
import { createDefaultState } from "../../data/presets";
import {
  clampEstimatorState,
  loadEstimatorState,
  loadLocale,
  loadTheme,
  MAX_CUSTOM_HOURS,
  MAX_CUSTOM_ITEMS,
  MAX_NOTES_LENGTH,
  MAX_TITLE_LENGTH,
  saveEstimatorState,
  saveLocale,
  saveTheme,
  STATE_STORAGE_KEY,
  type StorageLike,
  validateStoredState,
} from "../storage";

function createMemoryStorage(initial: Record<string, string> = {}): StorageLike & {
  dump: () => Record<string, string>;
} {
  const map = new Map<string, string>(Object.entries(initial));
  return {
    getItem: (key) => (map.has(key) ? (map.get(key) ?? null) : null),
    setItem: (key, value) => {
      map.set(key, value);
    },
    removeItem: (key) => {
      map.delete(key);
    },
    dump: () => Object.fromEntries(map.entries()),
  };
}

describe("storage validation, clamping, and corrupt-storage guard", () => {
  it("loads default state cleanly when storage is empty", () => {
    const storage = createMemoryStorage();
    const { state, corrupted } = loadEstimatorState(storage, "ru");
    expect(corrupted).toBe(false);
    expect(state.presetId).toBe("webapp");
    expect(state.currency).toBe("USD");
  });

  it("round-trips valid state through save and load", () => {
    const storage = createMemoryStorage();
    const original = {
      ...createDefaultState("portal", "en", "EUR"),
      hourlyRate: 45,
      complexity: "enterprise" as const,
      urgency: "rush" as const,
      customItems: [{ id: "c1", title: "SPFx migration", hours: 12 }],
    };

    expect(saveEstimatorState(storage, original)).toBe(true);
    const loaded = loadEstimatorState(storage, "en");
    expect(loaded.corrupted).toBe(false);
    expect(loaded.state).toEqual(original);
  });

  it("detects corrupted JSON without overwriting storage when theme or locale toggles", () => {
    const rawCorrupted = "{not-valid-json";
    const storage = createMemoryStorage({ [STATE_STORAGE_KEY]: rawCorrupted });

    const loaded = loadEstimatorState(storage, "ru");
    expect(loaded.corrupted).toBe(true);

    saveTheme(storage, "dark");
    saveLocale(storage, "en");

    expect(loadTheme(storage)).toBe("dark");
    expect(loadLocale(storage)).toBe("en");
    expect(storage.getItem(STATE_STORAGE_KEY)).toBe(rawCorrupted);
  });

  it("rejects invalid schemas cleanly", () => {
    expect(validateStoredState(null)).toBeNull();
    expect(validateStoredState([])).toBeNull();
    expect(validateStoredState({ presetId: "unknown" })).toBeNull();
    expect(
      validateStoredState({
        ...createDefaultState("landing"),
        currency: "BTC",
      })
    ).toBeNull();
    expect(
      validateStoredState({
        ...createDefaultState("landing"),
        hourlyRate: Number.NaN,
      })
    ).toBeNull();
  });

  it("clamps oversized strings, custom item counts, hours, rates, and drops unknown modules", () => {
    const oversizedCustom = Array.from({ length: MAX_CUSTOM_ITEMS + 5 }, (_, idx) => ({
      id: `id-${idx}`,
      title: "x".repeat(MAX_TITLE_LENGTH + 40),
      hours: MAX_CUSTOM_HOURS + 500,
    }));

    const clamped = clampEstimatorState({
      presetId: "landing",
      selectedModuleIds: ["lead-form", "lead-form", "non-existent-module"],
      customItems: oversizedCustom,
      currency: "USD",
      hourlyRate: 99999,
      complexity: "standard",
      urgency: "standard",
      brief: {
        projectName: "A".repeat(MAX_TITLE_LENGTH + 50),
        goal: "B".repeat(500),
        audience: "C".repeat(400),
        notes: "D".repeat(MAX_NOTES_LENGTH + 300),
      },
    });

    expect(clamped.selectedModuleIds).toEqual(["lead-form"]);
    expect(clamped.customItems).toHaveLength(MAX_CUSTOM_ITEMS);
    expect(clamped.customItems[0].title.length).toBe(MAX_TITLE_LENGTH);
    expect(clamped.customItems[0].hours).toBe(MAX_CUSTOM_HOURS);
    expect(clamped.hourlyRate).toBe(500);
    expect(clamped.brief.projectName.length).toBe(MAX_TITLE_LENGTH);
    expect(clamped.brief.notes.length).toBe(MAX_NOTES_LENGTH);
  });
});
