import { useState } from "react";
import { Check, Copy, Download, FileCode2, FileText, Printer } from "lucide-react";
import { PROJECT_PRESETS } from "../data/presets";
import { TRANSLATIONS } from "../i18n/translations";
import { formatMoney, formatMoneyRange, formatWeeksRange } from "../lib/calculator";
import {
  buildBriefJson,
  buildBriefMarkdown,
  makeSafeFilename,
  triggerFileDownload,
} from "../lib/exporter";
import type { EstimateSummary, EstimatorState, Locale } from "../types/estimator";

interface EstimatePreviewProps {
  state: EstimatorState;
  summary: EstimateSummary;
  locale: Locale;
}

export function EstimatePreview({ state, summary, locale }: EstimatePreviewProps) {
  const t = TRANSLATIONS[locale];
  const preset = PROJECT_PRESETS[state.presetId];
  const [activeTab, setActiveTab] = useState<"summary" | "document">("summary");
  const [copied, setCopied] = useState(false);

  const projectTitle = state.brief.projectName.trim() || preset.title[locale];

  const milestoneLabels = {
    discovery: t.milestoneDiscovery,
    build: t.milestoneBuild,
    launch: t.milestoneLaunch,
  };

  async function handleCopyMarkdown() {
    const md = buildBriefMarkdown(state, summary, locale);
    try {
      await navigator.clipboard.writeText(md);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      triggerFileDownload(md, makeSafeFilename(projectTitle, "md"), "text/markdown;charset=utf-8");
    }
  }

  function handleDownloadMarkdown() {
    const md = buildBriefMarkdown(state, summary, locale);
    triggerFileDownload(md, makeSafeFilename(projectTitle, "md"), "text/markdown;charset=utf-8");
  }

  function handleDownloadJson() {
    const json = buildBriefJson(state, summary, locale);
    triggerFileDownload(
      json,
      makeSafeFilename(projectTitle, "json"),
      "application/json;charset=utf-8"
    );
  }

  return (
    <aside className="print-sheet sc-card rounded-2xl p-4 sm:p-6 lg:sticky lg:top-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-xs font-semibold uppercase tracking-wider text-[var(--sc-accent-text)]">
            {t.previewHeading}
          </div>
          <h2 className="mt-0.5 truncate text-lg font-bold tracking-tight text-[var(--sc-text)]">
            {projectTitle}
          </h2>
          <p className="mt-0.5 text-xs text-[var(--sc-text-muted)]">
            {preset.title[locale]} · {t.complexityOptions[state.complexity].label} ·{" "}
            {t.urgencyOptions[state.urgency].label}
          </p>
        </div>

        <div className="no-print inline-flex rounded-lg border border-[var(--sc-border)] bg-[var(--sc-surface-muted)] p-0.5">
          <button
            type="button"
            onClick={() => setActiveTab("summary")}
            className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
              activeTab === "summary"
                ? "bg-[#0D7A6F] text-white dark:bg-[#2DD4BF] dark:text-[#0C1619]"
                : "text-[var(--sc-text-muted)] hover:text-[var(--sc-text)]"
            }`}
          >
            {t.briefTabSummary}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("document")}
            className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
              activeTab === "document"
                ? "bg-[#0D7A6F] text-white dark:bg-[#2DD4BF] dark:text-[#0C1619]"
                : "text-[var(--sc-text-muted)] hover:text-[var(--sc-text)]"
            }`}
          >
            {t.briefTabDocument}
          </button>
        </div>
      </div>

      {/* Hero budget summary */}
      <div className="mt-4 rounded-2xl border border-[#B5E2DA] bg-gradient-to-br from-[#D6F3EE] via-[#E7F8F5] to-[#E0F2FE] p-4 dark:border-[#244A4F] dark:from-[#133236] dark:via-[#142930] dark:to-[#122638]">
        <div className="text-xs font-medium text-[#0B5E56] dark:text-[#99F6E4]">
          {t.estimatedBudget}
        </div>
        <div className="sc-tabular mt-1 text-2xl font-bold tracking-tight text-[#083B37] sm:text-3xl dark:text-[#F0FDFA]">
          {formatMoneyRange(summary.minBudget, summary.maxBudget, state.currency, locale)}
        </div>

        <div className="mt-3.5 grid grid-cols-3 gap-2">
          <div className="rounded-xl bg-white/80 px-2.5 py-2 backdrop-blur-sm dark:bg-[#0C1619]/60">
            <div className="text-[11px] text-[var(--sc-text-muted)]">{t.estimatedEffort}</div>
            <div className="sc-tabular mt-0.5 text-sm font-semibold text-[var(--sc-text)]">
              {summary.minHours}–{summary.maxHours} {t.hoursShort}
            </div>
          </div>
          <div className="rounded-xl bg-white/80 px-2.5 py-2 backdrop-blur-sm dark:bg-[#0C1619]/60">
            <div className="text-[11px] text-[var(--sc-text-muted)]">{t.estimatedTimeline}</div>
            <div className="sc-tabular mt-0.5 text-sm font-semibold text-[var(--sc-text)]">
              {formatWeeksRange(summary.minWeeks, summary.maxWeeks, locale)} {t.weeksShort}
            </div>
          </div>
          <div className="rounded-xl bg-white/80 px-2.5 py-2 backdrop-blur-sm dark:bg-[#0C1619]/60">
            <div className="text-[11px] text-[var(--sc-text-muted)]">{t.effectiveRate}</div>
            <div className="sc-tabular mt-0.5 text-sm font-semibold text-[var(--sc-text)]">
              {formatMoney(summary.effectiveHourlyRate, state.currency, locale)} {t.perHour}
            </div>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="no-print mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0D7A6F] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0B6B61] dark:bg-[#2DD4BF] dark:text-[#0C1619] dark:hover:bg-[#14B8A6]"
        >
          <Printer className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.printPdf}</span>
        </button>

        <button
          type="button"
          onClick={handleCopyMarkdown}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--sc-border)] bg-[var(--sc-surface-muted)] px-3 py-2 text-xs font-semibold text-[var(--sc-text)] transition-colors hover:border-[var(--sc-border-strong)]"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-[#0D7A6F] dark:text-[#2DD4BF]" aria-hidden="true" />
          ) : (
            <Copy className="h-3.5 w-3.5 text-[var(--sc-text-muted)]" aria-hidden="true" />
          )}
          <span>{copied ? t.copiedMarkdown : t.copyMarkdown}</span>
        </button>

        <button
          type="button"
          onClick={handleDownloadMarkdown}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--sc-border)] bg-[var(--sc-surface)] px-3 py-2 text-xs font-semibold text-[var(--sc-text)] transition-colors hover:border-[var(--sc-border-strong)] hover:bg-[var(--sc-surface-muted)]"
        >
          <FileText className="h-3.5 w-3.5 text-[var(--sc-text-muted)]" aria-hidden="true" />
          <span>{t.downloadMarkdown}</span>
        </button>

        <button
          type="button"
          onClick={handleDownloadJson}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--sc-border)] bg-[var(--sc-surface)] px-3 py-2 text-xs font-semibold text-[var(--sc-text)] transition-colors hover:border-[var(--sc-border-strong)] hover:bg-[var(--sc-surface-muted)]"
        >
          <FileCode2 className="h-3.5 w-3.5 text-[var(--sc-text-muted)]" aria-hidden="true" />
          <span>{t.downloadJson}</span>
        </button>
      </div>

      {/* Milestones */}
      <div className="mt-5">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--sc-text-muted)]">
          {t.milestonesHeading}
        </h3>
        <div className="mt-2 flex h-2 w-full overflow-hidden rounded-full bg-[var(--sc-surface-muted)]">
          <div className="w-[30%] bg-[#0D7A6F] dark:bg-[#2DD4BF]" />
          <div className="w-[40%] bg-[#38BDF8] dark:bg-[#38BDF8]" />
          <div className="w-[30%] bg-[#FB923C] dark:bg-[#FB923C]" />
        </div>
        <div className="mt-2.5 space-y-2">
          {summary.milestones.map((ms) => (
            <div
              key={ms.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--sc-border)] bg-[var(--sc-surface-muted)] px-3 py-2"
            >
              <div className="flex items-center gap-2 text-xs font-medium text-[var(--sc-text)]">
                <span className="sc-tabular inline-flex rounded-md bg-[var(--sc-surface)] px-1.5 py-0.5 text-[11px] font-bold text-[var(--sc-accent-text)] ring-1 ring-[var(--sc-border)]">
                  {ms.percent}%
                </span>
                <span>{milestoneLabels[ms.id]}</span>
              </div>
              <span className="sc-tabular text-xs font-semibold text-[var(--sc-text)]">
                {formatMoneyRange(ms.minAmount, ms.maxAmount, state.currency, locale)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Brief / Scope detail */}
      {activeTab === "summary" ? (
        <div className="mt-5 space-y-4">
          {(state.brief.goal.trim() || state.brief.audience.trim() || state.brief.notes.trim()) && (
            <div className="rounded-xl border border-[var(--sc-border)] bg-[var(--sc-surface-muted)] p-3.5 text-xs">
              {state.brief.goal.trim() && (
                <div>
                  <span className="font-semibold text-[var(--sc-text)]">{t.goalLabel}: </span>
                  <span className="text-[var(--sc-text-muted)]">{state.brief.goal.trim()}</span>
                </div>
              )}
              {state.brief.audience.trim() && (
                <div className="mt-1.5">
                  <span className="font-semibold text-[var(--sc-text)]">{t.audienceLabel}: </span>
                  <span className="text-[var(--sc-text-muted)]">{state.brief.audience.trim()}</span>
                </div>
              )}
              {state.brief.notes.trim() && (
                <div className="mt-1.5">
                  <span className="font-semibold text-[var(--sc-text)]">{t.notesLabel}: </span>
                  <span className="text-[var(--sc-text-muted)]">{state.brief.notes.trim()}</span>
                </div>
              )}
            </div>
          )}

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--sc-text-muted)]">
              {t.includedScope}
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs text-[var(--sc-text)]">
              <li className="flex items-center justify-between gap-2 rounded-lg bg-[var(--sc-surface-muted)] px-2.5 py-1.5">
                <span>{t.baseArchitecture}</span>
                <span className="sc-tabular shrink-0 font-semibold text-[var(--sc-accent-text)]">
                  {preset.baseMinHours}–{preset.baseMaxHours} {t.hoursShort}
                </span>
              </li>
              {summary.selectedModules.map((mod) => (
                <li
                  key={mod.id}
                  className="flex items-center justify-between gap-2 rounded-lg px-2.5 py-1"
                >
                  <span className="min-w-0 truncate">{mod.title[locale]}</span>
                  <span className="sc-tabular shrink-0 font-medium text-[var(--sc-text-muted)]">
                    {mod.minHours}–{mod.maxHours} {t.hoursShort}
                  </span>
                </li>
              ))}
              {state.customItems.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-2 rounded-lg bg-[#E0F2FE]/60 px-2.5 py-1 dark:bg-[#123045]/60"
                >
                  <span className="min-w-0 truncate">{item.title}</span>
                  <span className="sc-tabular shrink-0 font-medium text-[#075985] dark:text-[#7DD3FC]">
                    {item.hours} {t.hoursShort}
                  </span>
                </li>
              ))}
            </ul>
            {summary.selectedModules.length === 0 && state.customItems.length === 0 && (
              <p className="mt-2 text-xs text-[var(--sc-text-muted)]">{t.emptyScopeHint}</p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 border-t border-[var(--sc-border)] pt-4 sm:grid-cols-2">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--sc-text-muted)]">
                {t.deliverablesHeading}
              </h3>
              <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs leading-relaxed text-[var(--sc-text)]">
                {preset.deliverables.map((d, idx) => (
                  <li key={idx}>{d[locale]}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--sc-text-muted)]">
                {t.assumptionsHeading}
              </h3>
              <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs leading-relaxed text-[var(--sc-text-muted)]">
                {preset.assumptions.map((a, idx) => (
                  <li key={idx}>{a[locale]}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--sc-text-muted)]">
              Markdown ТЗ / Brief
            </span>
            <button
              type="button"
              onClick={handleDownloadMarkdown}
              className="no-print inline-flex items-center gap-1 text-xs font-medium text-[var(--sc-accent-text)] hover:underline"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.downloadMarkdown}</span>
            </button>
          </div>
          <pre className="max-h-[420px] overflow-auto whitespace-pre-wrap rounded-xl border border-[var(--sc-border)] bg-[var(--sc-surface-muted)] p-3.5 font-mono text-xs leading-relaxed text-[var(--sc-text)]">
            {buildBriefMarkdown(state, summary, locale)}
          </pre>
        </div>
      )}

      <p className="mt-4 border-t border-[var(--sc-border)] pt-3 text-[11px] text-[var(--sc-text-muted)]">
        {t.printGeneratedNote}
      </p>
    </aside>
  );
}
