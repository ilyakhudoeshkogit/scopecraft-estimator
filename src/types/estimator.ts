export type Locale = "ru" | "en";
export type Theme = "light" | "dark";
export type Currency = "USD" | "EUR" | "BYN" | "RUB";
export type PresetId = "landing" | "webapp" | "bot" | "portal";
export type ComplexityLevel = "mvp" | "standard" | "enterprise";
export type UrgencyLevel = "relaxed" | "standard" | "rush";
export type ModuleCategory = "core" | "ux" | "integration" | "quality" | "ops";

export interface LocalizedText {
  ru: string;
  en: string;
}

export interface ScopeModule {
  id: string;
  category: ModuleCategory;
  title: LocalizedText;
  description: LocalizedText;
  minHours: number;
  maxHours: number;
  defaultSelected?: boolean;
}

export interface ProjectPreset {
  id: PresetId;
  title: LocalizedText;
  subtitle: LocalizedText;
  badge: LocalizedText;
  baseMinHours: number;
  baseMaxHours: number;
  modules: ScopeModule[];
  assumptions: LocalizedText[];
  deliverables: LocalizedText[];
  sampleBrief: {
    projectName: LocalizedText;
    goal: LocalizedText;
    audience: LocalizedText;
    notes: LocalizedText;
  };
}

export interface CustomLineItem {
  id: string;
  title: string;
  hours: number;
}

export interface ProjectBriefMeta {
  projectName: string;
  goal: string;
  audience: string;
  notes: string;
}

export interface EstimatorState {
  presetId: PresetId;
  selectedModuleIds: string[];
  customItems: CustomLineItem[];
  currency: Currency;
  hourlyRate: number;
  complexity: ComplexityLevel;
  urgency: UrgencyLevel;
  brief: ProjectBriefMeta;
}

export interface MilestoneItem {
  id: "discovery" | "build" | "launch";
  percent: number;
  minAmount: number;
  maxAmount: number;
}

export interface EstimateSummary {
  minHours: number;
  maxHours: number;
  minWeeks: number;
  maxWeeks: number;
  minBudget: number;
  maxBudget: number;
  effectiveHourlyRate: number;
  complexityMultiplier: number;
  urgencyMultiplier: number;
  milestones: MilestoneItem[];
  selectedModules: ScopeModule[];
}
