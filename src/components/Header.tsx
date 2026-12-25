import { Compass, Moon, RotateCcw, Sun } from "lucide-react";
import { TRANSLATIONS } from "../i18n/translations";
import type { Locale, Theme } from "../types/estimator";

interface HeaderProps {
  locale: Locale;
  theme: Theme;
  onToggleLocale: (next: Locale) => void;
  onToggleTheme: () => void;
  onReset: () => void;
}

export function Header({
  locale,
  theme,
  onToggleLocale,
  onToggleTheme,
  onReset,
}: HeaderProps) {
  const t = TRANSLATIONS[locale];

  return (
    <header className="no-print border-b border-[var(--sc-border)] bg-[var(--sc-surface)]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0D7A6F] text-white shadow-sm dark:bg-[#2DD4BF] dark:text-[#0C1619]">
            <Compass className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="truncate text-lg font-semibold tracking-tight text-[var(--sc-text)]">
                ScopeCraft
              </h1>
              <span className="inline-flex items-center rounded-full bg-[#D6F3EE] px-2.5 py-0.5 text-xs font-medium text-[#0B5E56] dark:bg-[#143B3A] dark:text-[#5EEAD4]">
                {t.localFirstBadge}
              </span>
            </div>
            <p className="truncate text-xs text-[var(--sc-text-muted)]">{t.appTagline}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Language"
            className="inline-flex rounded-lg border border-[var(--sc-border)] bg-[var(--sc-surface-muted)] p-0.5"
          >
            {(["ru", "en"] as const).map((lang) => {
              const active = locale === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => onToggleLocale(lang)}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold uppercase transition-colors ${
                    active
                      ? "bg-[#0D7A6F] text-white dark:bg-[#2DD4BF] dark:text-[#0C1619]"
                      : "text-[var(--sc-text-muted)] hover:text-[var(--sc-text)]"
                  }`}
                >
                  {lang}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "light" ? t.themeDark : t.themeLight}
            title={theme === "light" ? t.themeDark : t.themeLight}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--sc-border)] bg-[var(--sc-surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--sc-text)] transition-colors hover:border-[var(--sc-border-strong)] hover:bg-[var(--sc-surface-muted)]"
          >
            {theme === "light" ? (
              <Moon className="h-3.5 w-3.5 text-[#0D7A6F]" aria-hidden="true" />
            ) : (
              <Sun className="h-3.5 w-3.5 text-[#2DD4BF]" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">
              {theme === "light" ? t.themeDark : t.themeLight}
            </span>
          </button>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--sc-border)] bg-[var(--sc-surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--sc-text)] transition-colors hover:border-[var(--sc-border-strong)] hover:bg-[var(--sc-surface-muted)]"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[var(--sc-text-muted)]" aria-hidden="true" />
            <span>{t.resetDemo}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
