import type {
  ChoiceOption,
  MultipleChoiceStep,
  OrderingStep,
  Scenario,
  ScenarioStep,
  StepEvaluation,
  StepResponse,
  VariableClassificationStep,
} from "@/lib/scenarios/types";

function formatOptionLabels(options: ChoiceOption[], optionIds: string[]) {
  const labels = optionIds
    .map((optionId) => options.find((option) => option.id === optionId)?.label)
    .filter(Boolean);

  return labels.length > 0 ? labels.join(", ") : "No answer recorded";
}

function clampScore(score: number) {
  return Math.max(0, Math.round(score * 10) / 10);
}

function evaluateMultipleChoice(
  step: MultipleChoiceStep,
  response: Extract<StepResponse, { stepType: "multiple-choice" }>
): StepEvaluation {
  const selectedIds = new Set(response.selectedOptionIds);
  const correctIds = new Set(step.correctOptionIds);
  const correctSelections = step.correctOptionIds.filter((id) => selectedIds.has(id));
  const incorrectSelections = step.options
    .filter((option) => selectedIds.has(option.id) && !correctIds.has(option.id))
    .map((option) => option.id);
  const missedCorrect = step.correctOptionIds.filter((id) => !selectedIds.has(id));

  const rawFraction =
    correctSelections.length / step.correctOptionIds.length -
    incorrectSelections.length / step.options.length;
  const fraction = Math.max(0, Math.min(1, rawFraction));
  const scoreAwarded = clampScore(step.points * fraction);

  const strengths = correctSelections.map(
    (id) => step.options.find((option) => option.id === id)?.rationale ?? ""
  );
  const misses = [
    ...incorrectSelections.map(
      (id) => step.options.find((option) => option.id === id)?.rationale ?? ""
    ),
    ...missedCorrect.map(
      (id) => `Missing: ${step.options.find((option) => option.id === id)?.rationale ?? ""}`
    ),
  ].filter(Boolean);

  const fullyCorrect = missedCorrect.length === 0 && incorrectSelections.length === 0;
  const partiallyCorrect = !fullyCorrect && correctSelections.length > 0;

  return {
    stepId: step.id,
    level: fullyCorrect ? "correct" : partiallyCorrect ? "partial" : "incorrect",
    scoreAwarded,
    maxScore: step.points,
    summary: fullyCorrect
      ? "You identified the key modelling or causal considerations cleanly."
      : partiallyCorrect
        ? "You captured part of the logic, but one or more selections would still weaken the analysis."
        : "This answer misses the main modelling logic. Review the correct selections and why they matter.",
    learnerAnswerLabel: formatOptionLabels(step.options, response.selectedOptionIds),
    correctAnswerLabel: formatOptionLabels(step.options, step.correctOptionIds),
    strengths,
    misses,
    teachingFocus: step.teachingFocus,
  };
}

function evaluateOrdering(
  step: OrderingStep,
  response: Extract<StepResponse, { stepType: "ordering" }>
): StepEvaluation {
  const correctPositions = response.orderedIds.filter(
    (itemId, index) => step.correctOrder[index] === itemId
  ).length;
  const fraction = correctPositions / step.correctOrder.length;
  const scoreAwarded = clampScore(step.points * fraction);
  const strengths = response.orderedIds
    .filter((itemId, index) => step.correctOrder[index] === itemId)
    .map((itemId) => step.items.find((item) => item.id === itemId)?.rationale ?? "");
  const misses = step.correctOrder
    .filter((itemId, index) => response.orderedIds[index] !== itemId)
    .map((itemId, index) => {
      const item = step.items.find((entry) => entry.id === itemId);
      return `Position ${index + 1}: ${item?.rationale ?? ""}`;
    });
  const learnerAnswerLabel = response.orderedIds
    .map((itemId) => step.items.find((item) => item.id === itemId)?.label ?? itemId)
    .join(" → ");
  const correctAnswerLabel = step.correctOrder
    .map((itemId) => step.items.find((item) => item.id === itemId)?.label ?? itemId)
    .join(" → ");

  return {
    stepId: step.id,
    level:
      correctPositions === step.correctOrder.length
        ? "correct"
        : correctPositions > 0
          ? "partial"
          : "incorrect",
    scoreAwarded,
    maxScore: step.points,
    summary:
      correctPositions === step.correctOrder.length
        ? "You sequenced the workflow well."
        : "The order needs tightening. In health research, the analysis question should usually come before the model specification and interpretation.",
    learnerAnswerLabel,
    correctAnswerLabel,
    strengths: strengths.filter(Boolean),
    misses: misses.filter(Boolean),
    teachingFocus: step.teachingFocus,
  };
}

function evaluateVariableClassification(
  step: VariableClassificationStep,
  response: Extract<StepResponse, { stepType: "variable-classification" }>
): StepEvaluation {
  const variableIds = step.variables.map((variable) => variable.id);
  const correctCount = variableIds.filter(
    (variableId) => response.assignments[variableId] === step.correctAssignments[variableId]
  ).length;
  const fraction = correctCount / variableIds.length;
  const scoreAwarded = clampScore(step.points * fraction);
  const strengths = variableIds
    .filter(
      (variableId) => response.assignments[variableId] === step.correctAssignments[variableId]
    )
    .map((variableId) => {
      const variable = step.variables.find((item) => item.id === variableId);
      return `${variable?.label}: ${variable?.rationale ?? ""}`;
    });
  const misses = variableIds
    .filter(
      (variableId) => response.assignments[variableId] !== step.correctAssignments[variableId]
    )
    .map((variableId) => {
      const variable = step.variables.find((item) => item.id === variableId);
      const assigned = response.assignments[variableId] ?? "unassigned";
      const expected = step.correctAssignments[variableId];
      return `${variable?.label}: you chose ${assigned}, but ${expected} is stronger here. ${variable?.rationale ?? ""}`;
    });

  return {
    stepId: step.id,
    level:
      correctCount === variableIds.length
        ? "correct"
        : correctCount > 0
          ? "partial"
          : "incorrect",
    scoreAwarded,
    maxScore: step.points,
    summary:
      correctCount === variableIds.length
        ? "Your variable roles align well with the causal story."
        : `You classified ${correctCount} of ${variableIds.length} variables correctly. The missed roles point to where the causal story needs more work.`,
    learnerAnswerLabel: `${correctCount} of ${variableIds.length} variables classified correctly`,
    correctAnswerLabel: "Exposure, outcome, confounders, mediator, collider, and irrelevant roles matched",
    strengths: strengths.filter(Boolean),
    misses: misses.filter(Boolean),
    teachingFocus: step.teachingFocus,
  };
}

export function evaluateStep(step: ScenarioStep, response: StepResponse): StepEvaluation {
  if (step.type === "info" && response.stepType === "info") {
    return {
      stepId: step.id,
      level: "info",
      scoreAwarded: 0,
      maxScore: 0,
      summary: step.takeaway,
      learnerAnswerLabel: "Information acknowledged",
      correctAnswerLabel: step.takeaway,
      strengths: [step.body],
      misses: [],
      teachingFocus: step.teachingFocus,
    };
  }

  if (step.type === "single-choice" && response.stepType === "single-choice") {
    const selectedOption = step.options.find(
      (option) => option.id === response.selectedOptionId
    );
    const correctOption = step.options.find(
      (option) => option.id === step.correctOptionId
    );
    const isCorrect = response.selectedOptionId === step.correctOptionId;

    return {
      stepId: step.id,
      level: isCorrect ? "correct" : "incorrect",
      scoreAwarded: isCorrect ? step.points : 0,
      maxScore: step.points,
      summary: isCorrect
        ? correctOption?.rationale ?? "Strong choice."
        : `${selectedOption?.rationale ?? "That option misses the key issue."} A stronger answer was: ${correctOption?.label}.`,
      learnerAnswerLabel: selectedOption?.label ?? "No answer recorded",
      correctAnswerLabel: correctOption?.label ?? "Correct answer unavailable",
      strengths: isCorrect && correctOption ? [correctOption.rationale] : [],
      misses:
        !isCorrect && selectedOption && correctOption
          ? [selectedOption.rationale, `Best answer: ${correctOption.rationale}`]
          : [],
      teachingFocus: step.teachingFocus,
    };
  }

  if (step.type === "multiple-choice" && response.stepType === "multiple-choice") {
    return evaluateMultipleChoice(step, response);
  }

  if (step.type === "ordering" && response.stepType === "ordering") {
    return evaluateOrdering(step, response);
  }

  if (
    step.type === "variable-classification" &&
    response.stepType === "variable-classification"
  ) {
    return evaluateVariableClassification(step, response);
  }

  return {
    stepId: step.id,
    level: "incorrect",
    scoreAwarded: 0,
    maxScore: step.points,
    summary: "This response could not be evaluated because it did not match the step type.",
    learnerAnswerLabel: "Invalid response",
    correctAnswerLabel: "Check the question format",
    strengths: [],
    misses: ["The saved response shape does not match the current step."],
    teachingFocus: step.teachingFocus,
  };
}

export function sumEvaluationScores(evaluations: StepEvaluation[]) {
  return evaluations.reduce((total, evaluation) => total + evaluation.scoreAwarded, 0);
}

export function getScenarioEvaluationSummary(
  scenario: Scenario,
  evaluations: StepEvaluation[]
) {
  const maxScore = scenario.decisionSteps.reduce((total, step) => total + step.points, 0);
  const totalScore = sumEvaluationScores(evaluations);

  return {
    totalScore: clampScore(totalScore),
    maxScore,
    percent: maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0,
  };
}

