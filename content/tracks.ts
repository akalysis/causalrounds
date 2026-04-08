import type { Track } from "@/lib/scenarios/types";

export const tracks: Track[] = [
  {
    slug: "confounding",
    title: "Confounding and Causal Thinking",
    subtitle: "Learn to choose variables because of their causal role, not their availability.",
    description:
      "This track teaches exposure-outcome thinking, basic DAG logic, confounder selection, and how mediators and colliders can distort an otherwise sensible analysis.",
    estimatedMinutes: 22,
    difficulty: "Foundational",
    learningObjectives: [
      "Identify exposure, outcome, confounders, mediators, colliders, and irrelevant variables.",
      "Choose adjustment sets that match the causal question.",
      "Critically appraise overadjustment in observational health research.",
    ],
    teachingPromise:
      "You will practise thinking like a cautious analyst rather than a variable collector.",
    scenarioSlugs: [
      "physical-activity-frailty",
      "social-isolation-depression",
    ],
  },
  {
    slug: "binary-outcomes",
    title: "Binary Outcome Modelling",
    subtitle: "Model yes/no outcomes without losing sight of communication and interpretation.",
    description:
      "This track covers when logistic regression is appropriate, how to handle predictor coding, and why predicted probabilities often communicate findings more clearly than odds ratios alone.",
    estimatedMinutes: 21,
    difficulty: "Foundational",
    learningObjectives: [
      "Choose logistic regression when the outcome is binary.",
      "Handle coding and predictor form more thoughtfully.",
      "Interpret odds ratios and predicted probabilities in plain English.",
    ],
    teachingPromise:
      "You will move from statistical output to explanations that make sense to health researchers and clinicians.",
    scenarioSlugs: [
      "predicting-poor-self-rated-health",
      "odds-of-hospital-admission",
    ],
  },
  {
    slug: "survival",
    title: "Survival Analysis",
    subtitle: "Use follow-up time properly when events happen at different moments.",
    description:
      "This track introduces censoring, Kaplan-Meier curves, and Cox regression through ageing-cohort scenarios where follow-up time changes the statistical question.",
    estimatedMinutes: 23,
    difficulty: "Intermediate",
    learningObjectives: [
      "Recognise when time-to-event methods are needed.",
      "Understand basic censoring and Kaplan-Meier interpretation.",
      "Explain hazard ratios without overstating what they mean.",
    ],
    teachingPromise:
      "You will learn why time matters and how to explain survival-style output clearly.",
    scenarioSlugs: [
      "time-to-care-home-admission",
      "time-to-death-or-hospitalisation",
    ],
  },
];

