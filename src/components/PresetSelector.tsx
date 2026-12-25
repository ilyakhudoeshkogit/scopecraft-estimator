import { Bot, Building2, Globe, LayoutDashboard } from "lucide-react";
import { PROJECT_PRESETS } from "../data/presets";
import { TRANSLATIONS } from "../i18n/translations";
import type { Locale, PresetId } from "../types/estimator";

interface PresetSelectorProps {
  selectedPreset: PresetId;
  locale: Locale;
  onSelect: (presetId: PresetId) => void;
}

const PRESET_ICONS: Record<PresetId, typeof Globe> = {
  landing: Globe,
  webapp: LayoutDashboard,
  bot: Bot,
  portal: Building2,
};

const PRESET_BADGE_STYLES: Record<PresetId, string> = {
  landing: "bg-[#FFE4DC] text-[#9A3412] dark:bg-[#431F18] dark:text-[#FDBA74]",
  webapp: "bg-[#D6F3EE] text-[#0B5E56] dark:bg-[#143B3A] dark:text-[#5EEAD4]",
  bot: "bg-[#E0F2FE] text-[#075985] dark:bg-[#123045] dark:text-[#7DD3FC]",
  portal: "bg-[#FEF3C7] text-[#854D0E] dark:bg-[#3F3111] dark:text-[#FDE68A]",
};

const PRESET_ORDER: PresetId[] = ["landing", "webapp", "bot", "portal"];

export function PresetSelector({ selectedPreset, locale, onSelect }: PresetSelectorProps) {
  const t = TRANSLATIONS[locale];

  return (
    <section className="sc-card rounded-2xl p-4 sm:p-5">
      <h2 className="mb-3.5 text-sm font-semibold tracking-tight text-[var(--sc-text)]">
        {t.stepPreset}
      </h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {PRESET_ORDER.map((id) => {
          const preset = PROJECT_PRESETS[id];
          const Icon = PRESET_ICONS[id];
          const active = selectedPreset === id;

          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelect(id)}
              aria-pressed={active}
              className={`group flex flex-col items-start rounded-xl border p-3.5 text-left transition-all ${
                active
                  ? "border-[#0D7A6F] bg-[#EAF7F5] ring-2 ring-[#0D7A6F]/20 dark:border-[#2DD4BF] dark:bg-[#152F35] dark:ring-[#2DD4BF]/25"
                  : "border-[var(--sc-border)] bg-[var(--sc-surface)] hover:border-[var(--sc-border-strong)] hover:bg-[var(--sc-surface-muted)]"
              }`}
            >
              <div className="mb-2 flex w-full items-center justify-between gap-2">
                <span
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${
                    active
                      ? "bg-[#0D7A6F] text-white dark:bg-[#2DD4BF] dark:text-[#0C1619]"
                      : "bg-[var(--sc-surface-muted)] text-[#0D7A6F] dark:text-[#2DD4BF]"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${PRESET_BADGE_STYLES[id]}`}
                >
                  {preset.badge[locale]}
                </span>
              </div>

              <div className="text-sm font-semibold text-[var(--sc-text)]">
                {preset.title[locale]}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[var(--sc-text-muted)]">
                {preset.subtitle[locale]}
              </p>
              <div className="sc-tabular mt-2.5 text-[11px] font-medium text-[var(--sc-accent-text)]">
                {t.baseHoursLabel}: {preset.baseMinHours}–{preset.baseMaxHours} {t.hoursShort}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
