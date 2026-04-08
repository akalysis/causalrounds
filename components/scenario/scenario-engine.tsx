"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Play,
  RefreshCcw,
} from "lucide-react";
import { AiTutorPanel } from "@/components/scenario/ai-tutor-panel";
import { DecisionFeedback } from "@/components/scenario/decision-feedback";
import { InterpretationPanel } from "@/components/scenario/interpretation-panel";
import { ProgressBar } from "@/components/scenario/progress-bar";
import { QuestionBlock } from "@/components/scenario/question-block";
import { ResultsSummary } from "@/components/scenario/results-summary";
import { ScoreBadge } from "@/components/scenario/score-badge";
import { SurvivalPlotCard } from "@/components/scenario/survival-plot-card";
import { VariableClassifier } from "@/components/scenario/variable-classifier";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  createScenarioProgressRecord,
  type ScenarioProgressRecord,
} from "@/lib/progress-store";
import { evaluateStep, getScenarioEvaluationSummary } from "@/lib/scoring";
import type {
  OrderingStep,
  Scenario,
  StepEvaluation,
  StepResponse,
  Track,
  VariableRole,
} from "@/lib/scenarios/types";
import { useLearningProgress } from "@/hooks/use-learning-progress";
import { cn } from "@/lib/utils";

interface ScenarioEngineProps {
  scenario: Scenario;
  track: Track;
}

function isResponseReady(step: Scenario["decisionSteps"][number], response: StepResponse | null) {
  if (step.type === "info") {
    return true;
  }

  if (!response) {
    return false;
  }

  if (step.type === "single-choice" && response.stepType === "single-choice") {
    return Boolean(response.selectedOptionId);
  }

  if (step.type === "multiple-choice" && response.stepType === "multiple-choice") {
    return response.selectedOptionIds.length > 0;
  }

  if (step.type === "ordering" && response.stepType === "ordering") {
    return response.orderedIds.length === step.items.length;
  }

  if (
    step.type === "variable-classification" &&
    response.stepType === "variable-classification"
  ) {
    return step.variables.every((variable) => Boolean(response.assignments[variable.id]));
  }

  return false;
}

function OrderingQuestion({
  step,
  orderedIds,
  onChange,
}: {
  step: OrderingStep;
  orderedIds: string[];
  onChange: (orderedIds: string[]) => void;
}) {
  function moveItem(index: number, direction: "up" | "down") {
    const next = [...orderedIds];
    const swapIndex = direction === "up" ? index - 1 : index + 1;
    const current = next[index];
    next[index] = next[swapIndex];
    next[swapIndex] = current;
    onChange(next);
  }

  return (
    <div className="space-y-3">
      {orderedIds.map((itemId, index) => {
        const item = step.items.find((entry) => entry.id === itemId);
        if (!item) {
          return null;
        }

        return (
          <div
            key={item.id}
            className="grid gap-3 rounded-2xl border border-border/70 bg-background/85 p-4 lg:grid-cols-[1fr_auto]"
          >
            <div>
              <p className="font-medium text-foreground">
                {index + 1}. {item.label}
              </p>
              <p className="mt-1 text-sm leading-7 text-muted-foreground">
                {item.description}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                onClick={() => moveItem(index, "up")}
                disabled={index === 0}
              >
                <ArrowUp className="size-4" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                onClick={() => moveItem(index, "down")}
                disabled={index === orderedIds.length - 1}
              >
                <ArrowDown className="size-4" />
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function ScenarioEngine({ scenario, track }: ScenarioEngineProps) {
  const { progress, save, reset } = useLearningProgress();
  const storedProgress = progress.scenarios[scenario.slug];

  return (
    <ScenarioEngineSession
      key={storedProgress?.updatedAt ?? `${scenario.slug}-fresh`}
      scenario={scenario}
      track={track}
      storedProgress={storedProgress}
      save={save}
      reset={reset}
    />
  );
}

interface ScenarioEngineSessionProps extends ScenarioEngineProps {
  storedProgress?: ScenarioProgressRecord;
  save: (record: ScenarioProgressRecord) => void;
  reset: (slug: string) => void;
}

function ScenarioEngineSession({
  scenario,
  track,
  storedProgress,
  save,
  reset,
}: ScenarioEngineSessionProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(
    storedProgress?.currentStepIndex ?? 0
  );
  const [responses, setResponses] = useState<StepResponse[]>(
    storedProgress?.responses ?? []
  );
  const [evaluations, setEvaluations] = useState<StepEvaluation[]>(
    storedProgress?.evaluations ?? []
  );
  const [draftResponse, setDraftResponse] = useState<StepResponse | null>(null);
  const [pendingResponse, setPendingResponse] = useState<StepResponse | null>(null);
  const [pendingEvaluation, setPendingEvaluation] = useState<StepEvaluation | null>(null);

  const totalSteps = scenario.decisionSteps.length;
  const currentStep = scenario.decisionSteps[currentStepIndex];
  const scenarioScore = getScenarioEvaluationSummary(scenario, evaluations);
  const isComplete = currentStepIndex >= totalSteps;
  const progressPercent = totalSteps > 0 ? (currentStepIndex / totalSteps) * 100 : 0;

  function persistProgress(
    nextResponses: StepResponse[],
    nextEvaluations: StepEvaluation[],
    nextStepIndex: number
  ) {
    const summary = getScenarioEvaluationSummary(scenario, nextEvaluations);
    const completedAt =
      nextStepIndex >= totalSteps ? new Date().toISOString() : undefined;

    save(
      createScenarioProgressRecord(scenario, {
        currentStepIndex: nextStepIndex,
        status: nextStepIndex >= totalSteps ? "completed" : "in-progress",
        score: summary.totalScore,
        responses: nextResponses,
        evaluations: nextEvaluations,
        updatedAt: new Date().toISOString(),
        completedAt,
      })
    );
  }

  function advanceInfoStep() {
    if (!currentStep || currentStep.type !== "info") {
      return;
    }

    const infoResponse: StepResponse = {
      stepId: currentStep.id,
      stepType: "info",
      acknowledged: true,
    };
    const evaluation = evaluateStep(currentStep, infoResponse);
    const nextResponses = [...responses, infoResponse];
    const nextEvaluations = [...evaluations, evaluation];
    const nextStepIndex = currentStepIndex + 1;

    setResponses(nextResponses);
    setEvaluations(nextEvaluations);
    setCurrentStepIndex(nextStepIndex);
    setDraftResponse(null);
    setPendingResponse(null);
    setPendingEvaluation(null);
    persistProgress(nextResponses, nextEvaluations, nextStepIndex);
  }

  function submitCurrentAnswer() {
    if (!currentStep || currentStep.type === "info" || !draftResponse) {
      return;
    }

    const evaluation = evaluateStep(currentStep, draftResponse);
    setPendingResponse(draftResponse);
    setPendingEvaluation(evaluation);
  }

  function continueAfterFeedback() {
    if (!pendingEvaluation || !pendingResponse) {
      return;
    }

    const nextResponses = [...responses, pendingResponse];
    const nextEvaluations = [...evaluations, pendingEvaluation];
    const nextStepIndex = currentStepIndex + 1;

    setResponses(nextResponses);
    setEvaluations(nextEvaluations);
    setCurrentStepIndex(nextStepIndex);
    setDraftResponse(null);
    setPendingResponse(null);
    setPendingEvaluation(null);
    persistProgress(nextResponses, nextEvaluations, nextStepIndex);
  }

  function restartScenario() {
    reset(scenario.slug);
    setCurrentStepIndex(0);
    setResponses([]);
    setEvaluations([]);
    setDraftResponse(null);
    setPendingResponse(null);
    setPendingEvaluation(null);
  }

  function renderChoiceOptions() {
    if (!currentStep) {
      return null;
    }

    if (currentStep.type === "single-choice") {
      const selectedOptionId =
        draftResponse?.stepType === "single-choice" ? draftResponse.selectedOptionId : "";

      return (
        <div className="grid gap-3">
          {currentStep.options.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() =>
                setDraftResponse({
                  stepId: currentStep.id,
                  stepType: "single-choice",
                  selectedOptionId: option.id,
                })
              }
              className={cn(
                "rounded-2xl border p-4 text-left transition-all",
                selectedOptionId === option.id
                  ? "border-primary bg-primary/8 shadow-[0_10px_24px_rgba(31,93,98,0.08)]"
                  : "border-border/70 bg-background/85 hover:border-primary/50 hover:bg-background"
              )}
            >
              <p className="font-medium text-foreground">{option.label}</p>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">
                {option.description}
              </p>
            </button>
          ))}
        </div>
      );
    }

    if (currentStep.type === "multiple-choice") {
      const selectedOptionIds =
        draftResponse?.stepType === "multiple-choice"
          ? draftResponse.selectedOptionIds
          : [];

      return (
        <div className="grid gap-3">
          {currentStep.options.map((option) => {
            const isSelected = selectedOptionIds.includes(option.id);

            return (
              <button
                key={option.id}
                type="button"
                onClick={() => {
                  const nextIds = isSelected
                    ? selectedOptionIds.filter((id) => id !== option.id)
                    : [...selectedOptionIds, option.id];

                  setDraftResponse({
                    stepId: currentStep.id,
                    stepType: "multiple-choice",
                    selectedOptionIds: nextIds,
                  });
                }}
                className={cn(
                  "rounded-2xl border p-4 text-left transition-all",
                  isSelected
                    ? "border-primary bg-primary/8 shadow-[0_10px_24px_rgba(31,93,98,0.08)]"
                    : "border-border/70 bg-background/85 hover:border-primary/50 hover:bg-background"
                )}
              >
                <p className="font-medium text-foreground">{option.label}</p>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">
                  {option.description}
                </p>
              </button>
            );
          })}
        </div>
      );
    }

    if (currentStep.type === "ordering") {
      const orderedIds =
        draftResponse?.stepType === "ordering"
          ? draftResponse.orderedIds
          : currentStep.items.map((item) => item.id);

      return (
        <OrderingQuestion
          step={currentStep}
          orderedIds={orderedIds}
          onChange={(nextIds) =>
            setDraftResponse({
              stepId: currentStep.id,
              stepType: "ordering",
              orderedIds: nextIds,
            })
          }
        />
      );
    }

    if (currentStep.type === "variable-classification") {
      const assignments =
        draftResponse?.stepType === "variable-classification"
          ? draftResponse.assignments
          : {};

      return (
        <VariableClassifier
          step={currentStep}
          assignments={assignments as Record<string, VariableRole>}
          onChange={(nextAssignments) =>
            setDraftResponse({
              stepId: currentStep.id,
              stepType: "variable-classification",
              assignments: nextAssignments,
            })
          }
        />
      );
    }

    return null;
  }

  const contextualHint =
    pendingEvaluation?.teachingFocus ?? currentStep?.hint ?? scenario.aiTutor.mockPrompts[0];

  if (isComplete) {
    return (
      <ResultsSummary
        scenario={scenario}
        evaluations={evaluations}
        score={scenarioScore.totalScore}
        maxScore={scenarioScore.maxScore}
        onRestart={restartScenario}
      />
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="space-y-6">
        <Card className="border-border/70 bg-card/92 shadow-[0_14px_36px_rgba(15,23,42,0.06)]">
          <CardHeader className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                  {track.title}
                </p>
                <h1 className="font-heading text-4xl text-foreground">
                  {scenario.title}
                </h1>
                <p className="mt-2 max-w-3xl text-base leading-8 text-muted-foreground">
                  {scenario.shortDescription}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <ScoreBadge score={scenarioScore.totalScore} maxScore={scenarioScore.maxScore} />
                {storedProgress?.status === "in-progress" && currentStepIndex > 0 ? (
                  <span className="rounded-full border border-[#dacaa7] bg-[#f9efd9] px-3 py-1 text-sm text-[#7e5a1f]">
                    Resumed progress
                  </span>
                ) : null}
              </div>
            </div>
            <ProgressBar
              value={progressPercent}
              label="Scenario progress"
            />
          </CardHeader>
          <CardContent className="grid gap-6 lg:grid-cols-[1fr_260px]">
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                Research question
              </p>
              <p className="text-base leading-8 text-foreground">
                {scenario.researchQuestion}
              </p>
            </div>
            <div className="rounded-[1.75rem] border border-border/70 bg-background/85 p-5">
              <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                Dataset summary
              </p>
              <div className="mt-4 space-y-3">
                {scenario.datasetSummary.map((fact) => (
                  <div key={fact.label}>
                    <p className="text-sm font-medium text-foreground">{fact.label}</p>
                    <p className="text-sm leading-7 text-muted-foreground">{fact.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <QuestionBlock
          stepNumber={currentStepIndex + 1}
          totalSteps={totalSteps}
          title={currentStep.title}
          prompt={currentStep.prompt}
          points={currentStep.points}
          hint={currentStep.hint}
        >
          {currentStep.type === "info" ? (
            <div className="space-y-6">
              <div className="rounded-[1.75rem] border border-border/70 bg-background/85 p-5">
                <p className="text-base leading-8 text-foreground">{currentStep.body}</p>
                <div className="mt-4 rounded-2xl bg-secondary/70 p-4">
                  <p className="text-sm leading-7 text-foreground">
                    <span className="font-semibold">Key takeaway:</span> {currentStep.takeaway}
                  </p>
                </div>
              </div>
              <Button onClick={advanceInfoStep} size="lg" className="rounded-full px-5">
                Continue
                <ArrowRight className="size-4" />
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              {renderChoiceOptions()}

              {pendingEvaluation ? (
                <div className="space-y-4">
                  <DecisionFeedback evaluation={pendingEvaluation} />
                  <Button onClick={continueAfterFeedback} size="lg" className="rounded-full px-5">
                    Continue
                    <ArrowRight className="size-4" />
                  </Button>
                </div>
              ) : (
                <Button
                  onClick={submitCurrentAnswer}
                  size="lg"
                  className="rounded-full px-5"
                  disabled={!isResponseReady(currentStep, draftResponse)}
                >
                  Check answer
                  <Play className="size-4" />
                </Button>
              )}
            </div>
          )}
        </QuestionBlock>
      </div>

      <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
        <Card className="border-border/70 bg-card/92 shadow-none">
          <CardHeader>
            <h3 className="font-heading text-2xl text-foreground">Research context</h3>
          </CardHeader>
          <CardContent className="space-y-4">
            {scenario.researchContext.map((paragraph) => (
              <p key={paragraph} className="text-sm leading-7 text-muted-foreground">
                {paragraph}
              </p>
            ))}
            <div className="rounded-[1.5rem] border border-border/70 bg-background/85 p-4">
              <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                Learning objectives
              </p>
              <div className="mt-3 space-y-2">
                {scenario.learningObjectives.map((objective) => (
                  <p key={objective} className="text-sm leading-7 text-foreground">
                    {objective}
                  </p>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {scenario.regressionOutput ? (
          <InterpretationPanel output={scenario.regressionOutput} />
        ) : null}

        {scenario.survivalPlot ? (
          <SurvivalPlotCard plot={scenario.survivalPlot} />
        ) : null}

        <AiTutorPanel tutor={scenario.aiTutor} contextualHint={contextualHint} />

        <Card className="border-border/70 bg-card/92 shadow-none">
          <CardContent className="flex flex-wrap gap-3 p-5">
            <Button asChild variant="outline" size="lg" className="rounded-full">
              <Link href={`/tracks/${track.slug}`}>
                <ArrowLeft className="size-4" />
                Back to track
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="lg"
              className="rounded-full"
              onClick={restartScenario}
            >
              <RefreshCcw className="size-4" />
              Restart
            </Button>
          </CardContent>
        </Card>
      </aside>
    </div>
  );
}
