import { useState, type FormEvent } from "react";
import { Plus, Trash2 } from "lucide-react";
import { TRANSLATIONS } from "../i18n/translations";
import { MAX_CUSTOM_HOURS, MAX_CUSTOM_ITEMS, MAX_TITLE_LENGTH } from "../lib/storage";
import type { CustomLineItem, Locale } from "../types/estimator";

interface CustomItemsProps {
  items: CustomLineItem[];
  locale: Locale;
  onAdd: (title: string, hours: number) => void;
  onRemove: (id: string) => void;
}

export function CustomItems({ items, locale, onAdd, onRemove }: CustomItemsProps) {
  const t = TRANSLATIONS[locale];
  const [title, setTitle] = useState("");
  const [hoursText, setHoursText] = useState("6");

  const canAddMore = items.length < MAX_CUSTOM_ITEMS;

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const cleaned = title.trim();
    const parsedHours = Number.parseInt(hoursText, 10);
    if (!cleaned || !Number.isFinite(parsedHours) || parsedHours < 1 || !canAddMore) {
      return;
    }
    onAdd(cleaned.slice(0, MAX_TITLE_LENGTH), Math.min(MAX_CUSTOM_HOURS, parsedHours));
    setTitle("");
    setHoursText("6");
  }

  return (
    <section className="sc-card rounded-2xl p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="text-sm font-semibold tracking-tight text-[var(--sc-text)]">
          {t.stepCustom}
        </h2>
        <span className="sc-tabular text-xs text-[var(--sc-text-muted)]">
          {items.length} / {MAX_CUSTOM_ITEMS}
        </span>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-2 sm:flex-row">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={MAX_TITLE_LENGTH}
          placeholder={t.customTitlePlaceholder}
          disabled={!canAddMore}
          className="min-w-0 flex-1 rounded-xl border border-[var(--sc-border)] bg-[var(--sc-surface-muted)] px-3 py-2 text-sm text-[var(--sc-text)] placeholder:text-[var(--sc-text-muted)] focus:border-[#0D7A6F] focus:outline-none dark:focus:border-[#2DD4BF]"
        />
        <div className="flex gap-2">
          <input
            type="number"
            min={1}
            max={MAX_CUSTOM_HOURS}
            value={hoursText}
            onChange={(e) => setHoursText(e.target.value)}
            aria-label={t.customHoursPlaceholder}
            placeholder={t.customHoursPlaceholder}
            disabled={!canAddMore}
            className="sc-tabular w-24 rounded-xl border border-[var(--sc-border)] bg-[var(--sc-surface-muted)] px-3 py-2 text-sm text-[var(--sc-text)] focus:border-[#0D7A6F] focus:outline-none dark:focus:border-[#2DD4BF]"
          />
          <button
            type="submit"
            disabled={!canAddMore || !title.trim()}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#0D7A6F] px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0B6B61] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-[#2DD4BF] dark:text-[#0C1619] dark:hover:bg-[#14B8A6]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>{t.addCustomItem}</span>
          </button>
        </div>
      </form>

      {items.length === 0 ? (
        <p className="mt-3 text-xs text-[var(--sc-text-muted)]">{t.noCustomItems}</p>
      ) : (
        <ul className="mt-3 space-y-2">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between gap-2 rounded-xl border border-[var(--sc-border)] bg-[var(--sc-surface-muted)] px-3 py-2"
            >
              <span className="min-w-0 truncate text-sm text-[var(--sc-text)]">{item.title}</span>
              <div className="flex shrink-0 items-center gap-2">
                <span className="sc-tabular rounded-md bg-[var(--sc-surface)] px-2 py-0.5 text-xs font-semibold text-[var(--sc-accent-text)] ring-1 ring-[var(--sc-border)]">
                  +{item.hours} {t.hoursShort}
                </span>
                <button
                  type="button"
                  onClick={() => onRemove(item.id)}
                  aria-label={`${t.removeItem}: ${item.title}`}
                  className="rounded-lg p-1 text-[var(--sc-text-muted)] transition-colors hover:bg-[#FFE4DC] hover:text-[#9A3412] dark:hover:bg-[#431F18] dark:hover:text-[#FDBA74]"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
