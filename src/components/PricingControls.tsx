import { CURRENCIES, CURRENCY_META } from "../data/presets";
import { TRANSLATIONS } from "../i18n/translations";
import type { ComplexityLevel, Currency, Locale, UrgencyLevel } from "../types/estimator";

interface PricingControlsProps {
  currency: Currency;
  hourlyRate: number;
  complexity: ComplexityLevel;
  urgency: UrgencyLevel;
  locale: Locale;
  onChangeCurrency: (next: Currency) => void;
  onChangeHourlyRate: (rate: number) => void;
  onChangeComplexity: (level: ComplexityLevel) => void;
  onChangeUrgency: (level: UrgencyLevel) => void;
}

const COMPLEXITY_LEVELS: ComplexityLevel[] = ["mvp", "standard", "enterprise"];
const URGENCY_LEVELS: UrgencyLevel[] = ["relaxed", "standard", "rush"];

export function PricingControls({
  currency,
  hourlyRate,
  complexity,
  urgency,
  locale,
  onChangeCurrency,
  onChangeHourlyRate,
  onChangeComplexity,
  onChangeUrgency,
}: PricingControlsProps) {
  const t = TRANSLATIONS[locale];
  const meta = CURRENCY_META[currency];

  return (
    <section className="sc-card rounded-2xl p-4 sm:p-5">
      <h2 className="mb-4 text-sm font-semibold tracking-tight text-[var(--sc-text)]">
        {t.stepPricing}
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <span className="mb-1.5 block text-xs font-medium text-[var(--sc-text-muted)]">
            {t.currencyLabel}
          </span>
          <div className="grid grid-cols-4 gap-1.5">
            {CURRENCIES.map((code) => {
              const active = currency === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeCurrency(code)}
                  aria-pressed={active}
                  className={`rounded-xl border px-2 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? "border-[#0D7A6F] bg-[#0D7A6F] text-white dark:border-[#2DD4BF] dark:bg-[#2DD4BF] dark:text-[#0C1619]"
                      : "border-[var(--sc-border)] bg-[var(--sc-surface-muted)] text-[var(--sc-text)] hover:border-[var(--sc-border-strong)]"
                  }`}
                >
                  {code}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label
            htmlFor="sc-hourly-rate"
            className="mb-1.5 flex items-center justify-between text-xs font-medium text-[var(--sc-text-muted)]"
          >
            <span>{t.hourlyRateLabel}</span>
            <span className="sc-tabular font-semibold text-[var(--sc-accent-text)]">
              {hourlyRate} {meta.symbol} {t.perHour}
            </span>
          </label>
          <div className="flex items-center gap-2.5">
            <input
              id="sc-hourly-rate"
              type="number"
              min={meta.minRate}
              max={meta.maxRate}
              step={meta.step}
              value={hourlyRate}
              onChange={(e) => {
                const parsed = Number.parseFloat(e.target.value);
                if (Number.isFinite(parsed)) {
                  onChangeHourlyRate(parsed);
                }
              }}
              className="sc-tabular w-28 rounded-xl border border-[var(--sc-border)] bg-[var(--sc-surface-muted)] px-3 py-1.5 text-sm font-semibold text-[var(--sc-text)] focus:border-[#0D7A6F] focus:outline-none dark:focus:border-[#2DD4BF]"
            />
            <input
              type="range"
              min={meta.minRate}
              max={Math.min(meta.maxRate, meta.defaultRate * 4)}
              step={meta.step}
              value={Math.min(hourlyRate, meta.defaultRate * 4)}
              onChange={(e) => onChangeHourlyRate(Number(e.target.value))}
              aria-label={t.hourlyRateLabel}
              className="h-2 flex-1 cursor-pointer accent-[#0D7A6F] dark:accent-[#2DD4BF]"
            />
          </div>
        </div>
      </div>

      <div className="mt-4 space-y-4">
        <div>
          <span className="mb-1.5 block text-xs font-medium text-[var(--sc-text-muted)]">
            {t.complexityLabel}
          </span>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {COMPLEXITY_LEVELS.map((level) => {
              const active = complexity === level;
              const opt = t.complexityOptions[level];
              return (
                <button
                  key={level}
                  type="button"
                  onClick={() => onChangeComplexity(level)}
                  aria-pressed={active}
                  className={`rounded-xl border px-3 py-2 text-left transition-all ${
                    active
                      ? "border-[#0D7A6F] bg-[#D6F3EE] text-[#0B5E56] dark:border-[#2DD4BF] dark:bg-[#143B3A] dark:text-[#5EEAD4]"
                      : "border-[var(--sc-border)] bg-[var(--sc-surface)] text-[var(--sc-text)] hover:border-[var(--sc-border-strong)]"
                  }`}
                >
                  <div className="text-xs font-semibold">{opt.label}</div>
                  <div className="mt-0.5 text-[11px] opacity-85">{opt.hint}</div>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <span className="mb-1.5 block text-xs font-medium text-[var(--sc-text-muted)]">
            {t.urgencyLabel}
          </span>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {URGENCY_LEVELS.map((level) => {
              const active = urgency === level;
              const opt = t.urgencyOptions[level];
              return (
                <button
                  key={level}
                  type="button"
                  onClick={() => onChangeUrgency(level)}
                  aria-pressed={active}
                  className={`rounded-xl border px-3 py-2 text-left transition-all ${
                    active
                      ? level === "rush"
                        ? "border-[#C2410C] bg-[#FFE4DC] text-[#9A3412] dark:border-[#FB923C] dark:bg-[#431F18] dark:text-[#FDBA74]"
                        : "border-[#0D7A6F] bg-[#E0F2FE] text-[#075985] dark:border-[#38BDF8] dark:bg-[#123045] dark:text-[#7DD3FC]"
                      : "border-[var(--sc-border)] bg-[var(--sc-surface)] text-[var(--sc-text)] hover:border-[var(--sc-border-strong)]"
                  }`}
                >
                  <div className="text-xs font-semibold">{opt.label}</div>
                  <div className="mt-0.5 text-[11px] opacity-85">{opt.hint}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
