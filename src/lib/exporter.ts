import { PROJECT_PRESETS } from "../data/presets";
import { TRANSLATIONS } from "../i18n/translations";
import type { EstimateSummary, EstimatorState, Locale } from "../types/estimator";
import { formatMoney, formatMoneyRange, formatWeeksRange } from "./calculator";

export function buildBriefMarkdown(
  state: EstimatorState,
  summary: EstimateSummary,
  locale: Locale
): string {
  const t = TRANSLATIONS[locale];
  const preset = PROJECT_PRESETS[state.presetId];
  const title = state.brief.projectName.trim() || preset.title[locale];

  const lines: string[] = [
    `# ${title}`,
    "",
    `> ${preset.title[locale]} · ${t.complexityOptions[state.complexity].label} · ${t.urgencyOptions[state.urgency].label}`,
    "",
    `## ${t.estimatedBudget}`,
    "",
    `- **${t.estimatedBudget}:** ${formatMoneyRange(summary.minBudget, summary.maxBudget, state.currency, locale)}`,
    `- **${t.estimatedEffort}:** ${summary.minHours}–${summary.maxHours} ${t.hoursShort}`,
    `- **${t.estimatedTimeline}:** ${formatWeeksRange(summary.minWeeks, summary.maxWeeks, locale)} ${t.weeksShort}`,
    `- **${t.effectiveRate}:** ${formatMoney(summary.effectiveHourlyRate, state.currency, locale)} ${t.perHour}`,
    "",
  ];

  if (state.brief.goal.trim() || state.brief.audience.trim() || state.brief.notes.trim()) {
    lines.push(`## ${t.stepBrief.replace(/^\d+\.\s*/, "")}`, "");
    if (state.brief.goal.trim()) {
      lines.push(`- **${t.goalLabel}:** ${state.brief.goal.trim()}`);
    }
    if (state.brief.audience.trim()) {
      lines.push(`- **${t.audienceLabel}:** ${state.brief.audience.trim()}`);
    }
    if (state.brief.notes.trim()) {
      lines.push(`- **${t.notesLabel}:** ${state.brief.notes.trim()}`);
    }
    lines.push("");
  }

  lines.push(
    `## ${t.includedScope}`,
    "",
    `- **${t.baseArchitecture}** (${preset.baseMinHours}–${preset.baseMaxHours} ${t.hoursShort})`
  );

  for (const mod of summary.selectedModules) {
    lines.push(
      `- **${mod.title[locale]}** (${mod.minHours}–${mod.maxHours} ${t.hoursShort}) — ${mod.description[locale]}`
    );
  }

  if (state.customItems.length > 0) {
    lines.push("", `### ${t.customTasksHeading}`, "");
    for (const item of state.customItems) {
      lines.push(`- ${item.title} (${item.hours} ${t.hoursShort})`);
    }
  }

  const milestoneNames = {
    discovery: t.milestoneDiscovery,
    build: t.milestoneBuild,
    launch: t.milestoneLaunch,
  };

  lines.push("", `## ${t.milestonesHeading}`, "");
  for (const ms of summary.milestones) {
    lines.push(
      `- **${ms.percent}% — ${milestoneNames[ms.id]}:** ${formatMoneyRange(ms.minAmount, ms.maxAmount, state.currency, locale)}`
    );
  }

  lines.push("", `## ${t.deliverablesHeading}`, "");
  for (const item of preset.deliverables) {
    lines.push(`- ${item[locale]}`);
  }

  lines.push("", `## ${t.assumptionsHeading}`, "");
  for (const item of preset.assumptions) {
    lines.push(`- ${item[locale]}`);
  }

  lines.push("", `---`, `*${t.printGeneratedNote}*`, "");

  return lines.join("\n");
}

export function buildBriefJson(
  state: EstimatorState,
  summary: EstimateSummary,
  locale: Locale
): string {
  const preset = PROJECT_PRESETS[state.presetId];
  const payload = {
    generator: "ScopeCraft",
    schemaVersion: 1,
    locale,
    preset: {
      id: preset.id,
      title: preset.title[locale],
    },
    brief: state.brief,
    pricing: {
      currency: state.currency,
      baseHourlyRate: state.hourlyRate,
      effectiveHourlyRate: summary.effectiveHourlyRate,
      complexity: state.complexity,
      complexityMultiplier: summary.complexityMultiplier,
      urgency: state.urgency,
      urgencyMultiplier: summary.urgencyMultiplier,
    },
    estimate: {
      minHours: summary.minHours,
      maxHours: summary.maxHours,
      minWeeks: summary.minWeeks,
      maxWeeks: summary.maxWeeks,
      minBudget: summary.minBudget,
      maxBudget: summary.maxBudget,
      milestones: summary.milestones,
    },
    scope: {
      baseHours: { min: preset.baseMinHours, max: preset.baseMaxHours },
      modules: summary.selectedModules.map((m) => ({
        id: m.id,
        category: m.category,
        title: m.title[locale],
        minHours: m.minHours,
        maxHours: m.maxHours,
      })),
      customItems: state.customItems,
    },
    deliverables: preset.deliverables.map((d) => d[locale]),
    assumptions: preset.assumptions.map((a) => a[locale]),
  };

  return JSON.stringify(payload, null, 2);
}

export function makeSafeFilename(projectName: string, extension: "md" | "json"): string {
  const cleaned = projectName
    .toLowerCase()
    .replace(/[^a-z0-9\u0400-\u04ff\s-]+/gi, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 48);
  const slug = cleaned || "scopecraft-brief";
  return `${slug}.${extension}`;
}

export function triggerFileDownload(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
