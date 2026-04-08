export type TrackSlug = "confounding" | "binary-outcomes" | "survival";

export type ScenarioDifficulty = "Foundational" | "Intermediate" | "Advanced";

export type VariableRole =
  | "exposure"
  | "outcome"
  | "confounder"
  | "mediator"
  | "collider"
  | "irrelevant";

export interface DatasetFact {
  label: string;
  value: string;
}

export interface ChoiceOption {
  id: string;
  label: string;
  description: string;
  rationale: string;
}

export interface OrderingItem {
  id: string;
  label: string;
  description: string;
  rationale: string;
}

export interface VariableDefinition {
  id: string;
  label: string;
  description: string;
  rationale: string;
}

export interface BaseStep {
  id: string;
  title: string;
  prompt: string;
  hint?: string;
  points: number;
  teachingFocus: string;
}

export interface InfoStep extends BaseStep {
  type: "info";
  body: string;
  takeaway: string;
  points: 0;
}

export interface SingleChoiceStep extends BaseStep {
  type: "single-choice";
  options: ChoiceOption[];
  correctOptionId: string;
}

export interface MultipleChoiceStep extends BaseStep {
  type: "multiple-choice";
  options: ChoiceOption[];
  correctOptionIds: string[];
}

export interface OrderingStep extends BaseStep {
  type: "ordering";
  items: OrderingItem[];
  correctOrder: string[];
}

export interface VariableClassificationStep extends BaseStep {
  type: "variable-classification";
  variables: VariableDefinition[];
  categories: VariableRole[];
  correctAssignments: Record<string, VariableRole>;
}

export type ScenarioStep =
  | InfoStep
  | SingleChoiceStep
  | MultipleChoiceStep
  | OrderingStep
  | VariableClassificationStep;

export interface RegressionOutputRow {
  predictor: string;
  coefficient: string;
  oddsRatio: string;
  confidenceInterval: string;
  interpretation: string;
}

export interface PredictedProbabilityProfile {
  label: string;
  probability: number;
  explanation: string;
}

export interface RegressionOutput {
  title: string;
  description: string;
  rows: RegressionOutputRow[];
  predictedProfiles: PredictedProbabilityProfile[];
  communicationNote: string;
}

export interface SurvivalSeriesPoint {
  time: number;
  survival: number;
}

export interface SurvivalSeries {
  id: string;
  label: string;
  color: string;
  data: SurvivalSeriesPoint[];
}

export interface SurvivalPlot {
  title: string;
  description: string;
  xLabel: string;
  yLabel: string;
  series: SurvivalSeries[];
  notes: string[];
}

export interface AiTutorPreview {
  summary: string;
  futureCapabilities: string[];
  mockPrompts: string[];
}

export interface ScenarioFinalSummary {
  plainEnglish: string;
  strongerAnalysisPath: string[];
  keyTakeaways: string[];
}

export interface Scenario {
  slug: string;
  trackSlug: TrackSlug;
  title: string;
  shortDescription: string;
  researchContext: string[];
  datasetSummary: DatasetFact[];
  researchQuestion: string;
  estimatedMinutes: number;
  difficulty: ScenarioDifficulty;
  learningObjectives: string[];
  focusAreas: string[];
  decisionSteps: ScenarioStep[];
  finalSummary: ScenarioFinalSummary;
  aiTutor: AiTutorPreview;
  regressionOutput?: RegressionOutput;
  survivalPlot?: SurvivalPlot;
}

export interface Track {
  slug: TrackSlug;
  title: string;
  subtitle: string;
  description: string;
  estimatedMinutes: number;
  difficulty: ScenarioDifficulty;
  learningObjectives: string[];
  teachingPromise: string;
  scenarioSlugs: string[];
}

export type StepResponse =
  | { stepId: string; stepType: "info"; acknowledged: true }
  | { stepId: string; stepType: "single-choice"; selectedOptionId: string }
  | {
      stepId: string;
      stepType: "multiple-choice";
      selectedOptionIds: string[];
    }
  | { stepId: string; stepType: "ordering"; orderedIds: string[] }
  | {
      stepId: string;
      stepType: "variable-classification";
      assignments: Record<string, VariableRole>;
    };

export type EvaluationLevel = "correct" | "partial" | "incorrect" | "info";

export interface StepEvaluation {
  stepId: string;
  level: EvaluationLevel;
  scoreAwarded: number;
  maxScore: number;
  summary: string;
  learnerAnswerLabel: string;
  correctAnswerLabel: string;
  strengths: string[];
  misses: string[];
  teachingFocus: string;
}

