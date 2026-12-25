import {
  COMPLEXITY_MULTIPLIERS,
  CURRENCY_META,
  PROJECT_PRESETS,
  URGENCY_MULTIPLIERS,
  URGENCY_WEEKS_FACTOR,
  WEEKLY_BILLABLE_HOURS,
} from "../data/presets";
import type {
  Currency,
  EstimateSummary,
  EstimatorState,
  Locale,
  MilestoneItem,
} from "../types/estimator";

export function clampNumber(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function convertHourlyRate(rate: number, from: Currency, to: Currency): number {
  const fromMeta = CURRENCY_META[from];
  const toMeta = CURRENCY_META[to];
  if (from === to) {
    return clampNumber(Math.round(rate), toMeta.minRate, toMeta.maxRate);
  }
  const usdEquivalent = rate / fromMeta.fxPerUsd;
  const converted = Math.round(usdEquivalent * toMeta.fxPerUsd);
  return clampNumber(converted, toMeta.minRate, toMeta.maxRate);
}

export function splitMilestones(minTotal: number, maxTotal: number): MilestoneItem[] {
  const safeMin = Math.max(0, Math.round(minTotal));
  const safeMax = Math.max(safeMin, Math.round(maxTotal));

  const minDiscovery = Math.round(safeMin * 0.3);
  const minBuild = Math.round(safeMin * 0.4);
  const minLaunch = safeMin - minDiscovery - minBuild;

  const maxDiscovery = Math.round(safeMax * 0.3);
  const maxBuild = Math.round(safeMax * 0.4);
  const maxLaunch = safeMax - maxDiscovery - maxBuild;

  return [
    { id: "discovery", percent: 30, minAmount: minDiscovery, maxAmount: maxDiscovery },
    { id: "build", percent: 40, minAmount: minBuild, maxAmount: maxBuild },
    { id: "launch", percent: 30, minAmount: minLaunch, maxAmount: maxLaunch },
  ];
}

function roundHalfWeek(hours: number, factor: number): number {
  if (hours <= 0) return 0;
  const rawWeeks = (hours / WEEKLY_BILLABLE_HOURS) * factor;
  return Math.max(0.5, Math.round(rawWeeks * 2) / 2);
}

export function calculateEstimate(state: EstimatorState): EstimateSummary {
  const preset = PROJECT_PRESETS[state.presetId];
  const selectedSet = new Set(state.selectedModuleIds);
  const selectedModules = preset.modules.filter((m) => selectedSet.has(m.id));

  const modulesMinHours = selectedModules.reduce((sum, m) => sum + m.minHours, 0);
  const modulesMaxHours = selectedModules.reduce((sum, m) => sum + m.maxHours, 0);
  const customHours = state.customItems.reduce(
    (sum, item) => sum + clampNumber(Math.round(item.hours), 1, 400),
    0
  );

  const rawMinHours = preset.baseMinHours + modulesMinHours + customHours;
  const rawMaxHours = preset.baseMaxHours + modulesMaxHours + customHours;

  const complexityMultiplier = COMPLEXITY_MULTIPLIERS[state.complexity];
  const urgencyMultiplier = URGENCY_MULTIPLIERS[state.urgency];
  const weeksFactor = URGENCY_WEEKS_FACTOR[state.urgency];

  const minHours = Math.max(1, Math.round(rawMinHours * complexityMultiplier));
  const maxHours = Math.max(minHours, Math.round(rawMaxHours * complexityMultiplier));

  const currencyMeta = CURRENCY_META[state.currency];
  const safeRate = clampNumber(state.hourlyRate, currencyMeta.minRate, currencyMeta.maxRate);
  const effectiveHourlyRate = Math.round(safeRate * urgencyMultiplier);

  const minBudget = Math.round(minHours * safeRate * urgencyMultiplier);
  const maxBudget = Math.max(minBudget, Math.round(maxHours * safeRate * urgencyMultiplier));

  const minWeeks = roundHalfWeek(minHours, weeksFactor);
  const maxWeeks = Math.max(minWeeks, roundHalfWeek(maxHours, weeksFactor));

  const milestones = splitMilestones(minBudget, maxBudget);

  return {
    minHours,
    maxHours,
    minWeeks,
    maxWeeks,
    minBudget,
    maxBudget,
    effectiveHourlyRate,
    complexityMultiplier,
    urgencyMultiplier,
    milestones,
    selectedModules,
  };
}

export function formatMoney(amount: number, currency: Currency, locale: Locale): string {
  const formattedNumber = new Intl.NumberFormat(locale === "ru" ? "ru-RU" : "en-US", {
    maximumFractionDigits: 0,
  }).format(Math.round(amount));

  const symbol = CURRENCY_META[currency].symbol;
  if (currency === "USD" || currency === "EUR") {
    return locale === "ru" ? `${formattedNumber} ${symbol}` : `${symbol}${formattedNumber}`;
  }
  return `${formattedNumber} ${symbol}`;
}

export function formatMoneyRange(
  minAmount: number,
  maxAmount: number,
  currency: Currency,
  locale: Locale
): string {
  if (minAmount === maxAmount) {
    return formatMoney(minAmount, currency, locale);
  }
  return `${formatMoney(minAmount, currency, locale)} – ${formatMoney(maxAmount, currency, locale)}`;
}

export function formatWeeksRange(minWeeks: number, maxWeeks: number, locale: Locale): string {
  const fmt = (val: number) =>
    new Intl.NumberFormat(locale === "ru" ? "ru-RU" : "en-US", {
      minimumFractionDigits: val % 1 === 0 ? 0 : 1,
      maximumFractionDigits: 1,
    }).format(val);
  return minWeeks === maxWeeks ? fmt(minWeeks) : `${fmt(minWeeks)}–${fmt(maxWeeks)}`;
}
