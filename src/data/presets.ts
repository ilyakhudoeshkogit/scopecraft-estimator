import type {
  ComplexityLevel,
  Currency,
  EstimatorState,
  Locale,
  PresetId,
  ProjectPreset,
  UrgencyLevel,
} from "../types/estimator";

export const CURRENCIES: readonly Currency[] = ["USD", "EUR", "BYN", "RUB"] as const;

export const CURRENCY_META: Record<
  Currency,
  { symbol: string; defaultRate: number; minRate: number; maxRate: number; step: number; fxPerUsd: number }
> = {
  USD: { symbol: "$", defaultRate: 35, minRate: 5, maxRate: 500, step: 5, fxPerUsd: 1 },
  EUR: { symbol: "€", defaultRate: 32, minRate: 5, maxRate: 500, step: 5, fxPerUsd: 0.92 },
  BYN: { symbol: "BYN", defaultRate: 115, minRate: 15, maxRate: 1800, step: 5, fxPerUsd: 3.25 },
  RUB: { symbol: "₽", defaultRate: 3200, minRate: 400, maxRate: 50000, step: 100, fxPerUsd: 92 },
};

export const COMPLEXITY_MULTIPLIERS: Record<ComplexityLevel, number> = {
  mvp: 0.8,
  standard: 1.0,
  enterprise: 1.35,
};

export const URGENCY_MULTIPLIERS: Record<UrgencyLevel, number> = {
  relaxed: 0.92,
  standard: 1.0,
  rush: 1.25,
};

export const URGENCY_WEEKS_FACTOR: Record<UrgencyLevel, number> = {
  relaxed: 1.25,
  standard: 1.0,
  rush: 0.75,
};

export const WEEKLY_BILLABLE_HOURS = 28;

export const PROJECT_PRESETS: Record<PresetId, ProjectPreset> = {
  landing: {
    id: "landing",
    title: { ru: "Промо-сайт / Landing Page", en: "Landing Page / Promo Site" },
    subtitle: {
      ru: "Быстрый продуктовый сайт с фокусом на конверсию и чистую вёрстку",
      en: "Fast conversion-focused product site with crisp responsive layout",
    },
    badge: { ru: "Маркетинг", en: "Marketing" },
    baseMinHours: 10,
    baseMaxHours: 14,
    modules: [
      {
        id: "responsive-polish",
        category: "ux",
        title: { ru: "Адаптив и полировка UI", en: "Responsive Polish & Micro-UI" },
        description: {
          ru: "Десктоп, планшет и мобильный экран от 360px, плавные состояния",
          en: "Desktop, tablet and 360px mobile layouts with refined interaction states",
        },
        minHours: 6,
        maxHours: 10,
        defaultSelected: true,
      },
      {
        id: "lead-form",
        category: "core",
        title: { ru: "Форма заявок и валидация", en: "Lead Capture Form & Validation" },
        description: {
          ru: "Клиентская валидация, антиспам-поле и уведомление в мессенджер/почту",
          en: "Client validation, honeypot protection, and webhook/email notification",
        },
        minHours: 5,
        maxHours: 8,
        defaultSelected: true,
      },
      {
        id: "i18n",
        category: "ux",
        title: { ru: "Двуязычность (RU / EN)", en: "Bilingual Support (RU / EN)" },
        description: {
          ru: "Переключатель языка, локализованные тексты и мета-теги",
          en: "Language switcher with localized copy and SEO metadata",
        },
        minHours: 5,
        maxHours: 8,
      },
      {
        id: "analytics",
        category: "integration",
        title: { ru: "Аналитика и события", en: "Analytics & Conversion Events" },
        description: {
          ru: "Отслеживание кликов по CTA, отправки форм и базовых воронок",
          en: "CTA click tracking, form submission goals, and funnel events",
        },
        minHours: 3,
        maxHours: 5,
      },
      {
        id: "cms-content",
        category: "integration",
        title: { ru: "Редактируемый контент (CMS)", en: "Editable Content Layer (CMS)" },
        description: {
          ru: "Управление текстами, тарифами и кейсами без правки кода",
          en: "Manage copy, pricing tiers, and case studies without code edits",
        },
        minHours: 8,
        maxHours: 14,
      },
      {
        id: "seo-perf",
        category: "quality",
        title: { ru: "SEO и оптимизация скорости", en: "SEO & Core Web Vitals" },
        description: {
          ru: "OpenGraph, семантика, оптимизация изображений и Lighthouse 95+",
          en: "OpenGraph, semantic markup, image optimization, Lighthouse 95+",
        },
        minHours: 4,
        maxHours: 7,
        defaultSelected: true,
      },
      {
        id: "ci-deploy",
        category: "ops",
        title: { ru: "Деплой и CI/CD пайплайн", en: "Deployment & CI/CD Pipeline" },
        description: {
          ru: "Автосборка, превью веток, SSL и подключение домена",
          en: "Automated builds, preview links, SSL, and custom domain setup",
        },
        minHours: 3,
        maxHours: 5,
        defaultSelected: true,
      },
    ],
    assumptions: [
      {
        ru: "Тексты, логотип и базовые фото предоставляет заказчик до старта этапа сборки.",
        en: "Brand assets, logo, and initial copy are provided before the build phase.",
      },
      {
        ru: "В смету включены 2 итерации правок по согласованному макету.",
        en: "Two structured revision rounds on the approved layout are included.",
      },
      {
        ru: "Оплата домена и внешнего хостинга/CMS (если нужны) ведётся напрямую заказчиком.",
        en: "Third-party domain, hosting, or paid CMS fees are billed directly to the client.",
      },
    ],
    deliverables: [
      {
        ru: "Адаптивный сайт (production build + чистый исходный код в Git).",
        en: "Responsive production site and clean source code in a Git repository.",
      },
      {
        ru: "Настроенный автодеплой и краткая инструкция по обновлению контента.",
        en: "Automated deployment pipeline and a concise content handover guide.",
      },
      {
        ru: "Отчёт проверки скорости, доступности и базового SEO.",
        en: "Performance, accessibility, and baseline SEO verification checklist.",
      },
    ],
    sampleBrief: {
      projectName: {
        ru: "Промо-сайт студии «Северный Свет»",
        en: "Northlight Studio Promo Website",
      },
      goal: {
        ru: "Запустить современный сайт услуг с понятным каталогом пакетов и заявкой в 2 клика.",
        en: "Launch a crisp service website with clear packages and a two-click inquiry flow.",
      },
      audience: {
        ru: "Малый и средний бизнес, ищущий подрядчика на дизайн и запуск продуктов.",
        en: "Small and mid-size teams looking for a reliable product design & web partner.",
      },
      notes: {
        ru: "Нужен спокойный светлый интерфейс без перегруженных анимаций и быстрая загрузка с мобильного.",
        en: "Prefer a calm, light interface without heavy animations and fast mobile load times.",
      },
    },
  },

  webapp: {
    id: "webapp",
    title: { ru: "Веб-приложение / Mini-CRM", en: "Web App / Mini-CRM" },
    subtitle: {
      ru: "Личный кабинет, рабочие таблицы, фильтры, роли и отчётность",
      en: "Client portal, interactive dashboards, workflows, roles, and reporting",
    },
    badge: { ru: "Full-Stack", en: "Full-Stack" },
    baseMinHours: 24,
    baseMaxHours: 34,
    modules: [
      {
        id: "auth-roles",
        category: "core",
        title: { ru: "Авторизация и роли", en: "Authentication & Role Access" },
        description: {
          ru: "Вход, восстановление доступа, разграничение прав админ/менеджер/клиент",
          en: "Sign-in, recovery flow, and admin/manager/client permission guards",
        },
        minHours: 12,
        maxHours: 18,
        defaultSelected: true,
      },
      {
        id: "admin-panel",
        category: "core",
        title: { ru: "Админ-панель и справочники", en: "Admin Panel & Data Views" },
        description: {
          ru: "CRUD-таблицы, поиск, сортировка, фильтры и массовые действия",
          en: "CRUD tables, search, sorting, saved filters, and bulk actions",
        },
        minHours: 14,
        maxHours: 22,
        defaultSelected: true,
      },
      {
        id: "payments",
        category: "integration",
        title: { ru: "Онлайн-оплаты и счета", en: "Payments & Invoicing" },
        description: {
          ru: "Интеграция платёжного шлюза, вебхуки статусов и история транзакций",
          en: "Payment gateway integration, status webhooks, and transaction ledger",
        },
        minHours: 12,
        maxHours: 18,
      },
      {
        id: "api-integration",
        category: "integration",
        title: { ru: "Интеграция с внешним API", en: "External API Integration" },
        description: {
          ru: "Синхронизация с CRM/ERP/складом, обработка ошибок и ретраи",
          en: "Sync with CRM/ERP/external services with error handling and retries",
        },
        minHours: 10,
        maxHours: 16,
        defaultSelected: true,
      },
      {
        id: "i18n",
        category: "ux",
        title: { ru: "Мультиязычность (RU / EN)", en: "Multi-Language (RU / EN)" },
        description: {
          ru: "Переводы интерфейса, форматирование дат и валют под локаль",
          en: "Localized interface strings, dates, and currency formatting",
        },
        minHours: 7,
        maxHours: 11,
      },
      {
        id: "analytics-export",
        category: "ux",
        title: { ru: "Графики и экспорт CSV/PDF", en: "Charts & CSV/PDF Export" },
        description: {
          ru: "Сводные метрики по периодам и выгрузка отчётов для руководства",
          en: "Period KPI charts and clean executive report exports",
        },
        minHours: 8,
        maxHours: 14,
      },
      {
        id: "auto-tests",
        category: "quality",
        title: { ru: "Автотесты (Unit + E2E)", en: "Automated Tests (Unit + E2E)" },
        description: {
          ru: "Покрытие ключевой бизнес-логики и критических сценариев",
          en: "Unit coverage for core business rules plus critical smoke flows",
        },
        minHours: 8,
        maxHours: 14,
        defaultSelected: true,
      },
      {
        id: "ci-deploy",
        category: "ops",
        title: { ru: "Деплой, CI/CD и бэкапы", en: "Deployment, CI/CD & Backups" },
        description: {
          ru: "Docker/облачный деплой, переменные окружения, мониторинг и бэкапы БД",
          en: "Container/cloud deploy, env configuration, health checks, and DB backups",
        },
        minHours: 6,
        maxHours: 10,
        defaultSelected: true,
      },
    ],
    assumptions: [
      {
        ru: "Ключевые сценарии и схема сущностей фиксируются на этапе проектирования до начала разработки.",
        en: "Core user journeys and data entities are signed off during discovery before coding.",
      },
      {
        ru: "Доступы к сторонним API и тестовым песочницам предоставляет заказчик.",
        en: "Sandbox credentials and API documentation for third-party systems are provided by the client.",
      },
      {
        ru: "Инфраструктура (VPS / облако / БД) оформляется на аккаунт заказчика.",
        en: "Cloud hosting, managed database, and third-party accounts remain owned by the client.",
      },
    ],
    deliverables: [
      {
        ru: "Рабочее веб-приложение с исходным кодом, миграциями и документацией запуска.",
        en: "Production-ready web application, source code, migrations, and setup documentation.",
      },
      {
        ru: "Набор автотестов и настроенный CI-пайплайн проверки сборок.",
        en: "Automated test suite and CI verification workflow.",
      },
      {
        ru: "Демо-сессия передачи проекта и чек-лист администрирования.",
        en: "Handover walkthrough and admin operations checklist.",
      },
    ],
    sampleBrief: {
      projectName: {
        ru: "Кабинет учёта заказов «Бриз Логистика»",
        en: "Breeze Ops Client & Order Portal",
      },
      goal: {
        ru: "Перевести учёт заявок, статусов доставки и счетов из разрозненных таблиц в единую систему.",
        en: "Consolidate order tracking, delivery statuses, and invoices from spreadsheets into one portal.",
      },
      audience: {
        ru: "Команда из 12 менеджеров и ~150 постоянных B2B-клиентов.",
        en: "Internal team of 12 managers and ~150 recurring B2B accounts.",
      },
      notes: {
        ru: "Критично иметь быстрый поиск по номеру заказа и разграничение видимости по клиентам.",
        en: "Fast order lookup and strict per-client data isolation are top priorities.",
      },
    },
  },

  bot: {
    id: "bot",
    title: { ru: "Telegram / AI-бот и автоматизация", en: "Telegram / AI Bot & Automation" },
    subtitle: {
      ru: "Боты заявок, AI-ассистенты, парсинг и связки с Google Sheets / CRM",
      en: "Intake bots, AI assistants, scheduled workflows, and Sheets/CRM sync",
    },
    badge: { ru: "Автоматизация", en: "Automation" },
    baseMinHours: 14,
    baseMaxHours: 20,
    modules: [
      {
        id: "bot-flows",
        category: "core",
        title: { ru: "Интерактивные сценарии и меню", en: "Interactive Flows & Menus" },
        description: {
          ru: "Пошаговые анкеты, инлайн-кнопки, валидация ответов и состояния диалога",
          en: "Multi-step intake flows, inline keyboards, validation, and session state",
        },
        minHours: 8,
        maxHours: 12,
        defaultSelected: true,
      },
      {
        id: "ai-assistant",
        category: "integration",
        title: { ru: "AI-обработка и база знаний", en: "AI Processing & Knowledge Base" },
        description: {
          ru: "Ответы по документам компании, классификация обращений и структурированный вывод",
          en: "Document-grounded answers, ticket routing, and structured JSON extraction",
        },
        minHours: 10,
        maxHours: 16,
        defaultSelected: true,
      },
      {
        id: "sheets-crm",
        category: "integration",
        title: { ru: "Интеграция с CRM / Google Sheets", en: "CRM / Google Sheets Sync" },
        description: {
          ru: "Двусторонняя запись лидов, обновление статусов и уведомления команде",
          en: "Two-way lead sync, status updates, and instant team alerts",
        },
        minHours: 6,
        maxHours: 10,
        defaultSelected: true,
      },
      {
        id: "payments-sub",
        category: "integration",
        title: { ru: "Оплата и доступ по подписке", en: "Payments & Subscription Access" },
        description: {
          ru: "Приём платежей, автопродление и управление доступом в закрытые каналы",
          en: "Checkout links, renewal checks, and gated channel membership",
        },
        minHours: 8,
        maxHours: 14,
      },
      {
        id: "admin-broadcast",
        category: "core",
        title: { ru: "Админ-команды и статистика", en: "Admin Commands & Metrics" },
        description: {
          ru: "Выгрузка заявок, ручные уведомления и журнал ошибок",
          en: "Lead exports, targeted announcements, and error logs",
        },
        minHours: 5,
        maxHours: 9,
      },
      {
        id: "auto-tests",
        category: "quality",
        title: { ru: "Автотесты сценариев", en: "Scenario & Unit Tests" },
        description: {
          ru: "Проверка парсеров, расчётов и ключевых веток диалога",
          en: "Automated verification of parsers, business logic, and dialog states",
        },
        minHours: 5,
        maxHours: 9,
      },
      {
        id: "ci-deploy",
        category: "ops",
        title: { ru: "Деплой на VPS и автоперезапуск", en: "VPS Deploy & Health Alerts" },
        description: {
          ru: "Systemd/Docker, логирование, лимиты запросов и алерты при сбоях",
          en: "Docker/systemd service, structured logging, rate limits, and crash alerts",
        },
        minHours: 4,
        maxHours: 7,
        defaultSelected: true,
      },
    ],
    assumptions: [
      {
        ru: "Токены ботов и API-ключи AI-провайдеров оформляются на аккаунт заказчика.",
        en: "Bot tokens and AI provider API keys are provisioned on the client's own accounts.",
      },
      {
        ru: "Лимиты и тарифы внешних API (LLM, CRM) оплачиваются напрямую провайдерам.",
        en: "Usage-based LLM and external API costs are billed directly by the providers.",
      },
      {
        ru: "Регламент ответов и примеры типовых запросов согласуются на этапе проектирования.",
        en: "Tone rules and sample FAQ prompts are aligned during the initial discovery step.",
      },
    ],
    deliverables: [
      {
        ru: "Развёрнутый бот с исходным кодом, конфигурацией окружения и схемой сценариев.",
        en: "Deployed bot with clean source code, env template, and flow documentation.",
      },
      {
        ru: "Инструкция по обновлению промптов, текстов и добавлению администраторов.",
        en: "Operator guide for updating prompts, copy, and admin permissions.",
      },
      {
        ru: "Настроенный мониторинг доступности и резервное копирование базы.",
        en: "Uptime monitoring and automated database backup routine.",
      },
    ],
    sampleBrief: {
      projectName: {
        ru: "Telegram-ассистент записи «Аквамарин»",
        en: "Aquamarine Booking & Intake Bot",
      },
      goal: {
        ru: "Автоматизировать первичную квалификацию заявок 24/7 и передачу данных в таблицу менеджеров.",
        en: "Automate 24/7 lead qualification and structured handoff into the operations sheet.",
      },
      audience: {
        ru: "Новые клиенты из рекламы и постоянные подписчики Telegram-канала.",
        en: "Inbound prospects from ad campaigns and existing Telegram channel subscribers.",
      },
      notes: {
        ru: "Нужен быстрый перевод диалога на живого оператора, если вопрос нестандартный.",
        en: "Include a one-tap escalation path to a human operator for edge-case questions.",
      },
    },
  },

  portal: {
    id: "portal",
    title: { ru: "Корпоративный портал / SPFx", en: "Corporate Portal / SPFx Web Part" },
    subtitle: {
      ru: "Веб-парты SharePoint, дашборды отделов, интеграция с Microsoft Graph",
      en: "SharePoint web parts, department hubs, and Microsoft Graph integrations",
    },
    badge: { ru: "Enterprise", en: "Enterprise" },
    baseMinHours: 20,
    baseMaxHours: 30,
    modules: [
      {
        id: "spfx-webpart",
        category: "core",
        title: { ru: "Кастомный SPFx веб-парт (React + Fluent UI)", en: "Custom SPFx Web Part (React + Fluent UI)" },
        description: {
          ru: "Нативный корпоративный интерфейс, панель свойств и поддержка тем SharePoint",
          en: "Native corporate UI, property pane settings, and SharePoint theme tokens",
        },
        minHours: 14,
        maxHours: 20,
        defaultSelected: true,
      },
      {
        id: "graph-lists",
        category: "integration",
        title: { ru: "Интеграция SharePoint Lists / Graph API", en: "SharePoint Lists & Graph API" },
        description: {
          ru: "Чтение и запись списков, профили сотрудников, календари и права доступа",
          en: "List CRUD operations, user directory profiles, calendars, and permissions",
        },
        minHours: 10,
        maxHours: 16,
        defaultSelected: true,
      },
      {
        id: "approval-workflow",
        category: "core",
        title: { ru: "Согласования и статусная модель", en: "Approval Workflow & Statuses" },
        description: {
          ru: "Маршрут заявок, история решений и уведомления ответственным",
          en: "Multi-step request routing, audit history, and assignee notifications",
        },
        minHours: 12,
        maxHours: 18,
      },
      {
        id: "i18n",
        category: "ux",
        title: { ru: "Локализация (RU / EN)", en: "Localization (RU / EN)" },
        description: {
          ru: "Поддержка локалей SharePoint и единый словарь терминов",
          en: "SharePoint locale files and consistent bilingual terminology",
        },
        minHours: 6,
        maxHours: 10,
      },
      {
        id: "responsive-a11y",
        category: "ux",
        title: { ru: "Доступность (WCAG AA) и адаптив", en: "Accessibility (WCAG AA) & Responsive" },
        description: {
          ru: "Навигация с клавиатуры, контраст и корректная работа в секциях разной ширины",
          en: "Keyboard navigation, contrast compliance, and multi-column section layouts",
        },
        minHours: 6,
        maxHours: 10,
        defaultSelected: true,
      },
      {
        id: "auto-tests",
        category: "quality",
        title: { ru: "Unit-тесты и строгий линтинг", en: "Unit Tests & Strict Linting" },
        description: {
          ru: "Тесты сервисов данных, мапперов и проверка типов без предупреждений",
          en: "Service layer tests, data mappers, and zero-warning type checks",
        },
        minHours: 6,
        maxHours: 10,
        defaultSelected: true,
      },
      {
        id: "sppkg-ci",
        category: "ops",
        title: { ru: "Сборка .sppkg и документация деплоя", en: ".sppkg Packaging & Deploy Guide" },
        description: {
          ru: "Пакет для App Catalog, список Graph-разрешений и CI-сборка",
          en: "App Catalog package, Graph API permission manifest, and CI build script",
        },
        minHours: 5,
        maxHours: 8,
        defaultSelected: true,
      },
    ],
    assumptions: [
      {
        ru: "Тестовый тенант Microsoft 365 / SharePoint и одобрение Graph-разрешений обеспечивает администратор заказчика.",
        en: "A Microsoft 365 / SharePoint sandbox tenant and Graph API consent are provided by the client's admin.",
      },
      {
        ru: "Решение разворачивается в корпоративном App Catalog без сторонних внешних серверов.",
        en: "The package deploys into the tenant App Catalog with no external third-party backend required.",
      },
      {
        ru: "Структура списков SharePoint фиксируется до начала этапа интеграции.",
        en: "Target SharePoint list schemas are finalized before the integration phase.",
      },
    ],
    deliverables: [
      {
        ru: "Готовый пакет .sppkg и чистый исходный код репозитория.",
        en: "Production .sppkg package and clean source repository.",
      },
      {
        ru: "Схема списков SharePoint и инструкция развёртывания в App Catalog.",
        en: "SharePoint list provisioning schema and App Catalog deployment guide.",
      },
      {
        ru: "Краткое руководство администратора и отчёт по тестам.",
        en: "Admin configuration notes and automated test report.",
      },
    ],
    sampleBrief: {
      projectName: {
        ru: "Портал заявок на обучение сотрудников",
        en: "Employee Learning Requests Portal",
      },
      goal: {
        ru: "Сделать удобный веб-парт в SharePoint для подачи, согласования и отслеживания бюджета обучения.",
        en: "Deliver a clean SharePoint web part for submitting, approving, and tracking training requests.",
      },
      audience: {
        ru: "Сотрудники, тимлиды и HR-отдел (до 400 пользователей портала).",
        en: "Employees, team leads, and HR coordinators (up to 400 portal users).",
      },
      notes: {
        ru: "Важно сохранить нативный вид SharePoint и быструю загрузку без лишних зависимостей.",
        en: "Must feel native to SharePoint with fast initial render and minimal bundle weight.",
      },
    },
  },
};

export function createDefaultState(
  presetId: PresetId = "webapp",
  locale: Locale = "ru",
  currency: Currency = "USD"
): EstimatorState {
  const preset = PROJECT_PRESETS[presetId];
  return {
    presetId,
    selectedModuleIds: preset.modules
      .filter((module) => module.defaultSelected)
      .map((module) => module.id),
    customItems: [],
    currency,
    hourlyRate: CURRENCY_META[currency].defaultRate,
    complexity: "standard",
    urgency: "standard",
    brief: {
      projectName: preset.sampleBrief.projectName[locale],
      goal: preset.sampleBrief.goal[locale],
      audience: preset.sampleBrief.audience[locale],
      notes: preset.sampleBrief.notes[locale],
    },
  };
}
