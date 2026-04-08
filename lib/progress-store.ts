import type {
  Scenario,
  StepEvaluation,
  StepResponse,
  TrackSlug,
} from "@/lib/scenarios/types";

export const PROGRESS_STORAGE_KEY = "causalrounds-progress-v1";
export const PROGRESS_EVENT_NAME = "causalrounds-progress-change";

export interface ScenarioProgressRecord {
  slug: string;
  trackSlug: TrackSlug;
  status: "in-progress" | "completed";
  currentStepIndex: number;
  score: number;
  maxScore: number;
  responses: StepResponse[];
  evaluations: StepEvaluation[];
  updatedAt: string;
  completedAt?: string;
}

export interface LearningProgressState {
  scenarios: Record<string, ScenarioProgressRecord>;
}

export const emptyLearningProgress: LearningProgressState = {
  scenarios: {},
};

function isBrowser() {
  return typeof window !== "undefined";
}

export function readProgress(): LearningProgressState {
  if (!isBrowser()) {
    return emptyLearningProgress;
  }

  try {
    const rawValue = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!rawValue) {
      return emptyLearningProgress;
    }

    const parsed = JSON.parse(rawValue) as LearningProgressState;
    if (!parsed.scenarios) {
      return emptyLearningProgress;
    }

    return parsed;
  } catch {
    return emptyLearningProgress;
  }
}

function writeProgress(progress: LearningProgressState) {
  if (!isBrowser()) {
    return;
  }

  window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  window.dispatchEvent(new Event(PROGRESS_EVENT_NAME));
}

export function saveScenarioProgress(record: ScenarioProgressRecord) {
  const progress = readProgress();
  progress.scenarios[record.slug] = record;
  writeProgress(progress);
}

export function resetScenarioProgress(slug: string) {
  const progress = readProgress();
  delete progress.scenarios[slug];
  writeProgress(progress);
}

export function getScenarioProgress(slug: string) {
  return readProgress().scenarios[slug];
}

export function createScenarioProgressRecord(
  scenario: Scenario,
  values: Omit<ScenarioProgressRecord, "slug" | "trackSlug" | "maxScore">
): ScenarioProgressRecord {
  const maxScore = scenario.decisionSteps.reduce((total, step) => total + step.points, 0);

  return {
    slug: scenario.slug,
    trackSlug: scenario.trackSlug,
    maxScore,
    ...values,
  };
}
