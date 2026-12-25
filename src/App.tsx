import { useEffect, useMemo, useState } from "react";
import { AlertTriangle } from "lucide-react";
import { CustomItems } from "./components/CustomItems";
import { EstimatePreview } from "./components/EstimatePreview";
import { Header } from "./components/Header";
import { PresetSelector } from "./components/PresetSelector";
import { PricingControls } from "./components/PricingControls";
import { ProjectBriefForm } from "./components/ProjectBriefForm";
import { ScopeModules } from "./components/ScopeModules";
import { CURRENCY_META, PROJECT_PRESETS, createDefaultState } from "./data/presets";
import { TRANSLATIONS } from "./i18n/translations";
import { calculateEstimate, clampNumber, convertHourlyRate } from "./lib/calculator";
import {
  clearEstimatorState,
  loadEstimatorState,
  loadLocale,
  loadTheme,
  saveEstimatorState,
  saveLocale,
  saveTheme,
} from "./lib/storage";
import type {
  ComplexityLevel,
  Currency,
  EstimatorState,
  Locale,
  PresetId,
  ProjectBriefMeta,
  Theme,
  UrgencyLevel,
} from "./types/estimator";

function getBrowserStorage(): Storage | null {
  try {
    return typeof window !== "undefined" ? window.localStorage : null;
  } catch {
    return null;
  }
}

export function App() {
  const [locale, setLocale] = useState<Locale>(() => loadLocale(getBrowserStorage()));
  const [theme, setTheme] = useState<Theme>(() => loadTheme(getBrowserStorage()));

  const [initialSnapshot] = useState(() =>
    loadEstimatorState(getBrowserStorage(), loadLocale(getBrowserStorage()))
  );
  const [state, setState] = useState<EstimatorState>(initialSnapshot.state);
  const [storageCorrupted, setStorageCorrupted] = useState<boolean>(initialSnapshot.corrupted);

  const t = TRANSLATIONS[locale];
  const summary = useMemo(() => calculateEstimate(state), [state]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.lang = locale;
  }, [theme, locale]);

  function commitState(updater: (prev: EstimatorState) => EstimatorState) {
    setState((prev) => {
      const next = updater(prev);
      saveEstimatorState(getBrowserStorage(), next);
      return next;
    });
    if (storageCorrupted) {
      setStorageCorrupted(false);
    }
  }

  function handleToggleLocale(nextLocale: Locale) {
    setLocale(nextLocale);
    saveLocale(getBrowserStorage(), nextLocale);
  }

  function handleToggleTheme() {
    setTheme((prev) => {
      const next: Theme = prev === "light" ? "dark" : "light";
      saveTheme(getBrowserStorage(), next);
      return next;
    });
  }

  function handleSelectPreset(presetId: PresetId) {
    const preset = PROJECT_PRESETS[presetId];
    commitState((prev) => ({
      ...prev,
      presetId,
      selectedModuleIds: preset.modules.filter((m) => m.defaultSelected).map((m) => m.id),
      brief: {
        projectName: preset.sampleBrief.projectName[locale],
        goal: preset.sampleBrief.goal[locale],
        audience: preset.sampleBrief.audience[locale],
        notes: preset.sampleBrief.notes[locale],
      },
    }));
  }

  function handleToggleModule(moduleId: string) {
    commitState((prev) => {
      const exists = prev.selectedModuleIds.includes(moduleId);
      return {
        ...prev,
        selectedModuleIds: exists
          ? prev.selectedModuleIds.filter((id) => id !== moduleId)
          : [...prev.selectedModuleIds, moduleId],
      };
    });
  }

  function handleSelectAllModules() {
    const preset = PROJECT_PRESETS[state.presetId];
    commitState((prev) => ({
      ...prev,
      selectedModuleIds: preset.modules.map((m) => m.id),
    }));
  }

  function handleClearModules() {
    commitState((prev) => ({
      ...prev,
      selectedModuleIds: [],
    }));
  }

  function handleAddCustomItem(title: string, hours: number) {
    commitState((prev) => ({
      ...prev,
      customItems: [
        ...prev.customItems,
        {
          id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          title,
          hours,
        },
      ],
    }));
  }

  function handleRemoveCustomItem(id: string) {
    commitState((prev) => ({
      ...prev,
      customItems: prev.customItems.filter((item) => item.id !== id),
    }));
  }

  function handleChangeCurrency(nextCurrency: Currency) {
    commitState((prev) => ({
      ...prev,
      currency: nextCurrency,
      hourlyRate: convertHourlyRate(prev.hourlyRate, prev.currency, nextCurrency),
    }));
  }

  function handleChangeHourlyRate(rate: number) {
    commitState((prev) => {
      const meta = CURRENCY_META[prev.currency];
      return {
        ...prev,
        hourlyRate: clampNumber(Math.round(rate), meta.minRate, meta.maxRate),
      };
    });
  }

  function handleChangeComplexity(complexity: ComplexityLevel) {
    commitState((prev) => ({ ...prev, complexity }));
  }

  function handleChangeUrgency(urgency: UrgencyLevel) {
    commitState((prev) => ({ ...prev, urgency }));
  }

  function handleChangeBrief(patch: Partial<ProjectBriefMeta>) {
    commitState((prev) => ({
      ...prev,
      brief: { ...prev.brief, ...patch },
    }));
  }

  function handleResetDemo() {
    const fresh = createDefaultState("webapp", locale, "USD");
    clearEstimatorState(getBrowserStorage());
    saveEstimatorState(getBrowserStorage(), fresh);
    setState(fresh);
    setStorageCorrupted(false);
  }

  return (
    <div className="min-h-screen bg-[var(--sc-canvas)] text-[var(--sc-text)]">
      <Header
        locale={locale}
        theme={theme}
        onToggleLocale={handleToggleLocale}
        onToggleTheme={handleToggleTheme}
        onReset={handleResetDemo}
      />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {storageCorrupted && (
          <div
            role="alert"
            className="no-print mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#F59E0B]/40 bg-[#FEF3C7] px-4 py-3 text-xs text-[#854D0E] dark:border-[#F59E0B]/30 dark:bg-[#3F3111] dark:text-[#FDE68A]"
          >
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.corruptedNotice}</span>
            </div>
            <button
              type="button"
              onClick={handleResetDemo}
              className="rounded-lg bg-[#854D0E] px-3 py-1 font-semibold text-white transition-opacity hover:opacity-90 dark:bg-[#FDE68A] dark:text-[#0C1619]"
            >
              {t.corruptedResetCta}
            </button>
          </div>
        )}

        <div className="print-grid-reset grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.18fr)_minmax(360px,0.92fr)]">
          <div className="no-print space-y-5">
            <PresetSelector
              selectedPreset={state.presetId}
              locale={locale}
              onSelect={handleSelectPreset}
            />
            <ScopeModules
              presetId={state.presetId}
              selectedModuleIds={state.selectedModuleIds}
              locale={locale}
              onToggleModule={handleToggleModule}
              onSelectAll={handleSelectAllModules}
              onClearAll={handleClearModules}
            />
            <CustomItems
              items={state.customItems}
              locale={locale}
              onAdd={handleAddCustomItem}
              onRemove={handleRemoveCustomItem}
            />
            <PricingControls
              currency={state.currency}
              hourlyRate={state.hourlyRate}
              complexity={state.complexity}
              urgency={state.urgency}
              locale={locale}
              onChangeCurrency={handleChangeCurrency}
              onChangeHourlyRate={handleChangeHourlyRate}
              onChangeComplexity={handleChangeComplexity}
              onChangeUrgency={handleChangeUrgency}
            />
            <ProjectBriefForm
              brief={state.brief}
              locale={locale}
              onChange={handleChangeBrief}
            />
          </div>

          <EstimatePreview state={state} summary={summary} locale={locale} />
        </div>
      </main>
    </div>
  );
}

export default App;
