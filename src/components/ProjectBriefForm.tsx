import { TRANSLATIONS } from "../i18n/translations";
import {
  MAX_AUDIENCE_LENGTH,
  MAX_GOAL_LENGTH,
  MAX_NOTES_LENGTH,
  MAX_TITLE_LENGTH,
} from "../lib/storage";
import type { Locale, ProjectBriefMeta } from "../types/estimator";

interface ProjectBriefFormProps {
  brief: ProjectBriefMeta;
  locale: Locale;
  onChange: (patch: Partial<ProjectBriefMeta>) => void;
}

export function ProjectBriefForm({ brief, locale, onChange }: ProjectBriefFormProps) {
  const t = TRANSLATIONS[locale];

  return (
    <section className="sc-card rounded-2xl p-4 sm:p-5">
      <h2 className="mb-3.5 text-sm font-semibold tracking-tight text-[var(--sc-text)]">
        {t.stepBrief}
      </h2>

      <div className="space-y-3">
        <div>
          <label
            htmlFor="sc-project-name"
            className="mb-1 block text-xs font-medium text-[var(--sc-text-muted)]"
          >
            {t.projectNameLabel}
          </label>
          <input
            id="sc-project-name"
            type="text"
            maxLength={MAX_TITLE_LENGTH}
            value={brief.projectName}
            onChange={(e) => onChange({ projectName: e.target.value })}
            className="w-full rounded-xl border border-[var(--sc-border)] bg-[var(--sc-surface-muted)] px-3 py-2 text-sm text-[var(--sc-text)] focus:border-[#0D7A6F] focus:outline-none dark:focus:border-[#2DD4BF]"
          />
        </div>

        <div>
          <label
            htmlFor="sc-project-goal"
            className="mb-1 block text-xs font-medium text-[var(--sc-text-muted)]"
          >
            {t.goalLabel}
          </label>
          <textarea
            id="sc-project-goal"
            rows={2}
            maxLength={MAX_GOAL_LENGTH}
            value={brief.goal}
            onChange={(e) => onChange({ goal: e.target.value })}
            className="w-full resize-y rounded-xl border border-[var(--sc-border)] bg-[var(--sc-surface-muted)] px-3 py-2 text-sm text-[var(--sc-text)] focus:border-[#0D7A6F] focus:outline-none dark:focus:border-[#2DD4BF]"
          />
        </div>

        <div>
          <label
            htmlFor="sc-project-audience"
            className="mb-1 block text-xs font-medium text-[var(--sc-text-muted)]"
          >
            {t.audienceLabel}
          </label>
          <input
            id="sc-project-audience"
            type="text"
            maxLength={MAX_AUDIENCE_LENGTH}
            value={brief.audience}
            onChange={(e) => onChange({ audience: e.target.value })}
            className="w-full rounded-xl border border-[var(--sc-border)] bg-[var(--sc-surface-muted)] px-3 py-2 text-sm text-[var(--sc-text)] focus:border-[#0D7A6F] focus:outline-none dark:focus:border-[#2DD4BF]"
          />
        </div>

        <div>
          <label
            htmlFor="sc-project-notes"
            className="mb-1 block text-xs font-medium text-[var(--sc-text-muted)]"
          >
            {t.notesLabel}
          </label>
          <textarea
            id="sc-project-notes"
            rows={3}
            maxLength={MAX_NOTES_LENGTH}
            value={brief.notes}
            onChange={(e) => onChange({ notes: e.target.value })}
            className="w-full resize-y rounded-xl border border-[var(--sc-border)] bg-[var(--sc-surface-muted)] px-3 py-2 text-sm text-[var(--sc-text)] focus:border-[#0D7A6F] focus:outline-none dark:focus:border-[#2DD4BF]"
          />
        </div>
      </div>
    </section>
  );
}
