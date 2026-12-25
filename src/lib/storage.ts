import { CURRENCY_META, PROJECT_PRESETS, createDefaultState } from "../data/presets";
import type {
  ComplexityLevel,
  Currency,
  CustomLineItem,
  EstimatorState,
  Locale,
  PresetId,
  Theme,
  UrgencyLevel,
} from "../types/estimator";
import { clampNumber } from "./calculator";

export const STATE_STORAGE_KEY = "scopecraft_state_v1";
export const THEME_STORAGE_KEY = "scopecraft_theme_v1";
export const LOCALE_STORAGE_KEY = "scopecraft_locale_v1";

export const MAX_CUSTOM_ITEMS = 20;
export const MAX_TITLE_LENGTH = 120;
export const MAX_GOAL_LENGTH = 400;
export const MAX_AUDIENCE_LENGTH = 250;
export const MAX_NOTES_LENGTH = 1000;
export const MAX_CUSTOM_HOURS = 400;

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

const VALID_PRESETS = new Set<string>(["landing", "webapp", "bot", "portal"]);
const VALID_CURRENCIES = new Set<string>(["USD", "EUR", "BYN", "RUB"]);
const VALID_COMPLEXITIES = new Set<string>(["mvp", "standard", "enterprise"]);
const VALID_URGENCIES = new Set<string>(["relaxed", "standard", "rush"]);

function sanitizeString(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.slice(0, maxLength);
}

export function clampEstimatorState(state: EstimatorState): EstimatorState {
  const presetId: PresetId = VALID_PRESETS.has(state.presetId) ? state.presetId : "webapp";
  const preset = PROJECT_PRESETS[presetId];
  const validModuleIds = new Set(preset.modules.map((m) => m.id));

  const seenModules = new Set<string>();
  const selectedModuleIds: string[] = [];
  for (const id of state.selectedModuleIds) {
    if (typeof id === "string" && validModuleIds.has(id) && !seenModules.has(id)) {
      seenModules.add(id);
      selectedModuleIds.push(id);
    }
  }

  const currency: Currency = VALID_CURRENCIES.has(state.currency) ? state.currency : "USD";
  const currencyMeta = CURRENCY_META[currency];
  const hourlyRate = clampNumber(
    Math.round(state.hourlyRate),
    currencyMeta.minRate,
    currencyMeta.maxRate
  );

  const complexity: ComplexityLevel = VALID_COMPLEXITIES.has(state.complexity)
    ? state.complexity
    : "standard";
  const urgency: UrgencyLevel = VALID_URGENCIES.has(state.urgency) ? state.urgency : "standard";

  const seenCustomIds = new Set<string>();
  const customItems: CustomLineItem[] = [];
  for (const item of state.customItems) {
    if (customItems.length >= MAX_CUSTOM_ITEMS) break;
    if (!item || typeof item !== "object") continue;
    const title = sanitizeString(item.title, MAX_TITLE_LENGTH).trim();
    if (!title) continue;
    const id = sanitizeString(item.id, 64).trim() || `custom-${customItems.length + 1}`;
    if (seenCustomIds.has(id)) continue;
    seenCustomIds.add(id);
    const hours = clampNumber(Math.round(item.hours), 1, MAX_CUSTOM_HOURS);
    customItems.push({ id, title, hours });
  }

  return {
    presetId,
    selectedModuleIds,
    customItems,
    currency,
    hourlyRate,
    complexity,
    urgency,
    brief: {
      projectName: sanitizeString(state.brief?.projectName, MAX_TITLE_LENGTH),
      goal: sanitizeString(state.brief?.goal, MAX_GOAL_LENGTH),
      audience: sanitizeString(state.brief?.audience, MAX_AUDIENCE_LENGTH),
      notes: sanitizeString(state.brief?.notes, MAX_NOTES_LENGTH),
    },
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function validateStoredState(raw: unknown): EstimatorState | null {
  if (!isRecord(raw)) return null;
  if (typeof raw.presetId !== "string" || !VALID_PRESETS.has(raw.presetId)) return null;
  if (!Array.isArray(raw.selectedModuleIds)) return null;
  if (!Array.isArray(raw.customItems)) return null;
  if (typeof raw.currency !== "string" || !VALID_CURRENCIES.has(raw.currency)) return null;
  if (typeof raw.hourlyRate !== "number" || !Number.isFinite(raw.hourlyRate)) return null;
  if (typeof raw.complexity !== "string" || !VALID_COMPLEXITIES.has(raw.complexity)) return null;
  if (typeof raw.urgency !== "string" || !VALID_URGENCIES.has(raw.urgency)) return null;
  if (!isRecord(raw.brief)) return null;

  const customItems: CustomLineItem[] = [];
  for (const entry of raw.customItems) {
    if (!isRecord(entry)) return null;
    if (typeof entry.id !== "string" || typeof entry.title !== "string") return null;
    if (typeof entry.hours !== "number" || !Number.isFinite(entry.hours)) return null;
    customItems.push({ id: entry.id, title: entry.title, hours: entry.hours });
  }

  const candidate: EstimatorState = {
    presetId: raw.presetId as PresetId,
    selectedModuleIds: raw.selectedModuleIds.filter((x): x is string => typeof x === "string"),
    customItems,
    currency: raw.currency as Currency,
    hourlyRate: raw.hourlyRate,
    complexity: raw.complexity as ComplexityLevel,
    urgency: raw.urgency as UrgencyLevel,
    brief: {
      projectName: typeof raw.brief.projectName === "string" ? raw.brief.projectName : "",
      goal: typeof raw.brief.goal === "string" ? raw.brief.goal : "",
      audience: typeof raw.brief.audience === "string" ? raw.brief.audience : "",
      notes: typeof raw.brief.notes === "string" ? raw.brief.notes : "",
    },
  };

  return clampEstimatorState(candidate);
}

export function loadEstimatorState(
  storage: StorageLike | null,
  fallbackLocale: Locale = "ru"
): { state: EstimatorState; corrupted: boolean } {
  if (!storage) {
    return { state: createDefaultState("webapp", fallbackLocale), corrupted: false };
  }

  try {
    const rawText = storage.getItem(STATE_STORAGE_KEY);
    if (rawText === null) {
      return { state: createDefaultState("webapp", fallbackLocale), corrupted: false };
    }
    const parsed: unknown = JSON.parse(rawText);
    const validated = validateStoredState(parsed);
    if (!validated) {
      return { state: createDefaultState("webapp", fallbackLocale), corrupted: true };
    }
    return { state: validated, corrupted: false };
  } catch {
    return { state: createDefaultState("webapp", fallbackLocale), corrupted: true };
  }
}

export function saveEstimatorState(storage: StorageLike | null, state: EstimatorState): boolean {
  if (!storage) return false;
  try {
    const clamped = clampEstimatorState(state);
    storage.setItem(STATE_STORAGE_KEY, JSON.stringify(clamped));
    return true;
  } catch {
    return false;
  }
}

export function clearEstimatorState(storage: StorageLike | null): void {
  if (!storage) return;
  try {
    storage.removeItem(STATE_STORAGE_KEY);
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function loadTheme(storage: StorageLike | null): Theme {
  if (!storage) return "light";
  try {
    const val = storage.getItem(THEME_STORAGE_KEY);
    return val === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

export function saveTheme(storage: StorageLike | null, theme: Theme): void {
  if (!storage) return;
  try {
    storage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage errors
  }
}

export function loadLocale(storage: StorageLike | null): Locale {
  if (!storage) return "ru";
  try {
    const val = storage.getItem(LOCALE_STORAGE_KEY);
    return val === "en" ? "en" : "ru";
  } catch {
    return "ru";
  }
}

export function saveLocale(storage: StorageLike | null, locale: Locale): void {
  if (!storage) return;
  try {
    storage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Ignore storage errors
  }
}
