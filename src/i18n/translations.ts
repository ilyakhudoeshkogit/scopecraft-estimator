import type { ComplexityLevel, Locale, ModuleCategory, UrgencyLevel } from "../types/estimator";

export interface TranslationDict {
  appTagline: string;
  localFirstBadge: string;
  resetDemo: string;
  themeLight: string;
  themeDark: string;
  corruptedNotice: string;
  corruptedResetCta: string;
  stepPreset: string;
  stepScope: string;
  stepCustom: string;
  stepPricing: string;
  stepBrief: string;
  baseHoursLabel: string;
  hoursShort: string;
  weeksShort: string;
  selectedCount: string;
  selectAll: string;
  clearOptional: string;
  customTitlePlaceholder: string;
  customHoursPlaceholder: string;
  addCustomItem: string;
  removeItem: string;
  noCustomItems: string;
  currencyLabel: string;
  hourlyRateLabel: string;
  perHour: string;
  complexityLabel: string;
  urgencyLabel: string;
  projectNameLabel: string;
  goalLabel: string;
  audienceLabel: string;
  notesLabel: string;
  previewHeading: string;
  previewSubheading: string;
  estimatedBudget: string;
  estimatedEffort: string;
  estimatedTimeline: string;
  effectiveRate: string;
  milestonesHeading: string;
  milestoneDiscovery: string;
  milestoneBuild: string;
  milestoneLaunch: string;
  briefTabSummary: string;
  briefTabDocument: string;
  includedScope: string;
  baseArchitecture: string;
  customTasksHeading: string;
  assumptionsHeading: string;
  deliverablesHeading: string;
  copyMarkdown: string;
  copiedMarkdown: string;
  downloadMarkdown: string;
  downloadJson: string;
  printPdf: string;
  emptyScopeHint: string;
  printGeneratedNote: string;
  categories: Record<ModuleCategory, string>;
  complexityOptions: Record<ComplexityLevel, { label: string; hint: string }>;
  urgencyOptions: Record<UrgencyLevel, { label: string; hint: string }>;
}

export const TRANSLATIONS: Record<Locale, TranslationDict> = {
  ru: {
    appTagline: "Калькулятор сметы и конструктор ТЗ",
    localFirstBadge: "100% локально в браузере",
    resetDemo: "Сбросить демо",
    themeLight: "Светлая тема",
    themeDark: "Тёмная тема",
    corruptedNotice:
      "Обнаружены повреждённые сохранённые данные в браузере. Загружен шаблон по умолчанию (старая запись не перезаписана до явного изменения или сброса).",
    corruptedResetCta: "Очистить и сбросить",
    stepPreset: "1. Тип проекта",
    stepScope: "2. Функциональные модули",
    stepCustom: "3. Дополнительные задачи",
    stepPricing: "4. Ставка, сложность и сроки",
    stepBrief: "5. Параметры брифа / ТЗ",
    baseHoursLabel: "База и проектирование",
    hoursShort: "ч",
    weeksShort: "нед.",
    selectedCount: "Выбрано модулей",
    selectAll: "Выбрать все",
    clearOptional: "Сбросить модули",
    customTitlePlaceholder: "Например: миграция данных из Excel",
    customHoursPlaceholder: "Часы",
    addCustomItem: "Добавить",
    removeItem: "Удалить",
    noCustomItems: "Можно добавить специфичные задачи клиента с оценкой в часах.",
    currencyLabel: "Валюта",
    hourlyRateLabel: "Базовая ставка",
    perHour: "/ ч",
    complexityLabel: "Сложность реализации",
    urgencyLabel: "Срочность запуска",
    projectNameLabel: "Название проекта",
    goalLabel: "Главная цель",
    audienceLabel: "Целевая аудитория",
    notesLabel: "Ограничения, интеграции и пожелания",
    previewHeading: "Живая смета и бриф",
    previewSubheading: "Пересчитывается мгновенно при любом изменении параметров",
    estimatedBudget: "Ориентировочный бюджет",
    estimatedEffort: "Трудоёмкость",
    estimatedTimeline: "Срок реализации",
    effectiveRate: "Итоговая ставка",
    milestonesHeading: "График оплаты по этапам (30 / 40 / 30)",
    milestoneDiscovery: "Старт и проектирование",
    milestoneBuild: "Основная разработка и демо",
    milestoneLaunch: "Тестирование, запуск и передача",
    briefTabSummary: "Сводка сметы",
    briefTabDocument: "Предпросмотр ТЗ",
    includedScope: "Состав работ",
    baseArchitecture: "Проектирование, архитектура и базовая настройка",
    customTasksHeading: "Дополнительные позиции",
    assumptionsHeading: "Допущения и границы",
    deliverablesHeading: "Результаты (Deliverables)",
    copyMarkdown: "Копировать MD",
    copiedMarkdown: "Скопировано!",
    downloadMarkdown: "Скачать .md",
    downloadJson: "Скачать .json",
    printPdf: "Печать / PDF",
    emptyScopeHint: "Выберите хотя бы один модуль или добавьте свою задачу для детального расчёта.",
    printGeneratedNote: "Смета сформирована в ScopeCraft — ориентировочная оценка до детального аудита требований.",
    categories: {
      core: "Ядро",
      ux: "UX / UI",
      integration: "Интеграция",
      quality: "Качество",
      ops: "Инфра",
    },
    complexityOptions: {
      mvp: { label: "MVP", hint: "0.8× — быстрый старт" },
      standard: { label: "Standard", hint: "1.0× — оптимальный баланс" },
      enterprise: { label: "Enterprise", hint: "1.35× — повышенный запас" },
    },
    urgencyOptions: {
      relaxed: { label: "Спокойно", hint: "0.92× — гибкий график" },
      standard: { label: "Обычно", hint: "1.0× — стандартный темп" },
      rush: { label: "Срочно", hint: "1.25× — приоритетный спринт" },
    },
  },
  en: {
    appTagline: "Project Estimator & Technical Brief Builder",
    localFirstBadge: "100% local-first",
    resetDemo: "Reset Demo",
    themeLight: "Light theme",
    themeDark: "Dark theme",
    corruptedNotice:
      "Corrupted saved data was detected in your browser. Loaded defaults in memory without overwriting storage until you edit or reset.",
    corruptedResetCta: "Clear & Reset",
    stepPreset: "1. Project Preset",
    stepScope: "2. Feature Modules",
    stepCustom: "3. Custom Line Items",
    stepPricing: "4. Rate, Complexity & Urgency",
    stepBrief: "5. Technical Brief Details",
    baseHoursLabel: "Discovery & setup",
    hoursShort: "h",
    weeksShort: "wks",
    selectedCount: "Selected modules",
    selectAll: "Select all",
    clearOptional: "Clear modules",
    customTitlePlaceholder: "e.g. Legacy spreadsheet data import",
    customHoursPlaceholder: "Hours",
    addCustomItem: "Add",
    removeItem: "Remove",
    noCustomItems: "Add any client-specific tasks with a custom hour estimate.",
    currencyLabel: "Currency",
    hourlyRateLabel: "Base hourly rate",
    perHour: "/ h",
    complexityLabel: "Complexity tier",
    urgencyLabel: "Delivery urgency",
    projectNameLabel: "Project name",
    goalLabel: "Primary goal",
    audienceLabel: "Target audience",
    notesLabel: "Constraints, integrations & notes",
    previewHeading: "Live Estimate & Brief",
    previewSubheading: "Updates instantly as you adjust scope, complexity, or urgency",
    estimatedBudget: "Estimated Budget",
    estimatedEffort: "Effort Range",
    estimatedTimeline: "Estimated Timeline",
    effectiveRate: "Effective Rate",
    milestonesHeading: "Milestone Payment Split (30 / 40 / 30)",
    milestoneDiscovery: "Kickoff & Architecture",
    milestoneBuild: "Core Build & Mid-Point Demo",
    milestoneLaunch: "QA, Launch & Handover",
    briefTabSummary: "Estimate Summary",
    briefTabDocument: "Brief Preview",
    includedScope: "Included Scope",
    baseArchitecture: "Discovery, architecture & core setup",
    customTasksHeading: "Custom Line Items",
    assumptionsHeading: "Key Assumptions",
    deliverablesHeading: "Deliverables",
    copyMarkdown: "Copy MD",
    copiedMarkdown: "Copied!",
    downloadMarkdown: "Download .md",
    downloadJson: "Download .json",
    printPdf: "Print / PDF",
    emptyScopeHint: "Select at least one module or add a custom item for a detailed breakdown.",
    printGeneratedNote: "Generated with ScopeCraft — indicative estimate prior to detailed requirements sign-off.",
    categories: {
      core: "Core",
      ux: "UX / UI",
      integration: "Integration",
      quality: "Quality",
      ops: "Ops",
    },
    complexityOptions: {
      mvp: { label: "MVP", hint: "0.8× — lean launch" },
      standard: { label: "Standard", hint: "1.0× — balanced scope" },
      enterprise: { label: "Enterprise", hint: "1.35× — hardened delivery" },
    },
    urgencyOptions: {
      relaxed: { label: "Relaxed", hint: "0.92× — flexible schedule" },
      standard: { label: "Standard", hint: "1.0× — normal cadence" },
      rush: { label: "Rush", hint: "1.25× — priority sprint" },
    },
  },
};
