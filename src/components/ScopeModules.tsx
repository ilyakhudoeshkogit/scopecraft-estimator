import { Check } from "lucide-react";
import { PROJECT_PRESETS } from "../data/presets";
import { TRANSLATIONS } from "../i18n/translations";
import type { Locale, ModuleCategory, PresetId } from "../types/estimator";

interface ScopeModulesProps {
  presetId: PresetId;
  selectedModuleIds: string[];
  locale: Locale;
  onToggleModule: (moduleId: string) => void;
  onSelectAll: () => void;
  onClearAll: () => void;
}

const CATEGORY_CHIP: Record<ModuleCategory, string> = {
  core: "bg-[#D6F3EE] text-[#0B5E56] dark:bg-[#143B3A] dark:text-[#5EEAD4]",
  ux: "bg-[#FFE4DC] text-[#9A3412] dark:bg-[#431F18] dark:text-[#FDBA74]",
  integration: "bg-[#E0F2FE] text-[#075985] dark:bg-[#123045] dark:text-[#7DD3FC]",
  quality: "bg-[#FEF3C7] text-[#854D0E] dark:bg-[#3F3111] dark:text-[#FDE68A]",
  ops: "bg-[#E6F4F1] text-[#115E59] dark:bg-[#1A3336] dark:text-[#99F6E4]",
};

export function ScopeModules({
  presetId,
  selectedModuleIds,
  locale,
  onToggleModule,
  onSelectAll,
  onClearAll,
}: ScopeModulesProps) {
  const t = TRANSLATIONS[locale];
  const preset = PROJECT_PRESETS[presetId];
  const selectedSet = new Set(selectedModuleIds);

  return (
    <section className="sc-card rounded-2xl p-4 sm:p-5">
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-semibold tracking-tight text-[var(--sc-text)]">
            {t.stepScope}
          </h2>
          <p className="sc-tabular text-xs text-[var(--sc-text-muted)]">
            {t.selectedCount}: {selectedModuleIds.length} / {preset.modules.length}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onSelectAll}
            className="rounded-lg border border-[var(--sc-border)] bg-[var(--sc-surface-muted)] px-2.5 py-1 text-xs font-medium text-[var(--sc-text)] transition-colors hover:border-[var(--sc-border-strong)]"
          >
            {t.selectAll}
          </button>
          <button
            type="button"
            onClick={onClearAll}
            className="rounded-lg border border-[var(--sc-border)] bg-[var(--sc-surface)] px-2.5 py-1 text-xs font-medium text-[var(--sc-text-muted)] transition-colors hover:border-[var(--sc-border-strong)] hover:text-[var(--sc-text)]"
          >
            {t.clearOptional}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2.5">
        {preset.modules.map((mod) => {
          const checked = selectedSet.has(mod.id);
          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => onToggleModule(mod.id)}
              aria-pressed={checked}
              className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-all ${
                checked
                  ? "border-[#0D7A6F] bg-[#EDF8F6] dark:border-[#2DD4BF] dark:bg-[#152F35]"
                  : "border-[var(--sc-border)] bg-[var(--sc-surface)] hover:border-[var(--sc-border-strong)] hover:bg-[var(--sc-surface-muted)]"
              }`}
            >
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                  checked
                    ? "border-[#0D7A6F] bg-[#0D7A6F] text-white dark:border-[#2DD4BF] dark:bg-[#2DD4BF] dark:text-[#0C1619]"
                    : "border-[var(--sc-border-strong)] bg-[var(--sc-surface)]"
                }`}
              >
                {checked && <Check className="h-3.5 w-3.5 stroke-[2.75]" aria-hidden="true" />}
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-medium text-[var(--sc-text)]">
                    {mod.title[locale]}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${CATEGORY_CHIP[mod.category]}`}
                    >
                      {t.categories[mod.category]}
                    </span>
                    <span className="sc-tabular rounded-md bg-[var(--sc-surface)] px-2 py-0.5 text-xs font-semibold text-[var(--sc-text)] ring-1 ring-[var(--sc-border)]">
                      +{mod.minHours}–{mod.maxHours} {t.hoursShort}
                    </span>
                  </div>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[var(--sc-text-muted)]">
                  {mod.description[locale]}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
