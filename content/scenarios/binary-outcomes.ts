import type { Scenario } from "@/lib/scenarios/types";

export const binaryOutcomeScenarios: Scenario[] = [
  {
    slug: "predicting-poor-self-rated-health",
    trackSlug: "binary-outcomes",
    title: "Predicting Poor Self-Rated Health",
    shortDescription:
      "Choose a sensible logistic regression strategy and interpret the output in language a health-research audience can use.",
    researchContext: [
      "A primary care research team wants to build an explanatory model for poor self-rated health in adults aged 55 years and older.",
      "The outcome is coded as poor or not poor self-rated health at the baseline assessment. The team wants a model that is statistically appropriate and easy to communicate to clinicians and supervisors.",
    ],
    datasetSummary: [
      { label: "Study design", value: "Cross-sectional baseline analysis" },
      { label: "Sample", value: "2,180 adults aged 55+" },
      { label: "Outcome", value: "Poor self-rated health: yes / no" },
      {
        label: "Candidate predictors",
        value:
          "Age, number of long-term conditions, difficulty climbing stairs, loneliness score",
      },
      {
        label: "Communication goal",
        value:
          "Explain both model coefficients and predicted probabilities to a clinical audience",
      },
    ],
    researchQuestion:
      "How should the team model and communicate the probability of poor self-rated health?",
    estimatedMinutes: 11,
    difficulty: "Foundational",
    learningObjectives: [
      "Recognise when logistic regression is appropriate for a binary outcome.",
      "Avoid unthinking categorisation of continuous predictors.",
      "Interpret odds ratios and predicted probabilities in plain English.",
    ],
    focusAreas: [
      "Logistic regression",
      "Outcome coding",
      "Continuous predictors",
      "Non-linearity",
      "Predicted probabilities",
    ],
    regressionOutput: {
      title: "Illustrative logistic regression output",
      description:
        "This mock output is designed for teaching interpretation, not for reproducing a specific published analysis.",
      rows: [
        {
          predictor: "Age (per 5 years)",
          coefficient: "0.17",
          oddsRatio: "1.19",
          confidenceInterval: "1.10 to 1.29",
          interpretation:
            "After accounting for the other predictors, each additional 5 years of age is associated with higher odds of reporting poor health.",
        },
        {
          predictor: "Difficulty climbing stairs",
          coefficient: "0.88",
          oddsRatio: "2.41",
          confidenceInterval: "1.98 to 2.94",
          interpretation:
            "Participants reporting stair difficulty have substantially higher odds of poor self-rated health than those without that difficulty.",
        },
        {
          predictor: "Loneliness score (per 3 points)",
          coefficient: "0.31",
          oddsRatio: "1.36",
          confidenceInterval: "1.21 to 1.54",
          interpretation:
            "Higher loneliness is associated with higher odds of poor self-rated health.",
        },
        {
          predictor: "Two or more long-term conditions",
          coefficient: "0.73",
          oddsRatio: "2.08",
          confidenceInterval: "1.72 to 2.52",
          interpretation:
            "Multimorbidity is associated with roughly doubled odds of poor self-rated health.",
        },
      ],
      predictedProfiles: [
        {
          label: "62-year-old with no stair difficulty and low loneliness",
          probability: 0.14,
          explanation:
            "For a low-risk profile, the model predicts about a 14% chance of reporting poor health.",
        },
        {
          label: "78-year-old with stair difficulty, loneliness, and multimorbidity",
          probability: 0.57,
          explanation:
            "For a higher-risk profile, the predicted probability rises to about 57%, which is often easier to communicate than multiplying odds ratios.",
        },
      ],
      communicationNote:
        "Odds ratios describe relative changes in odds, but predicted probabilities answer the question many clinicians and patients actually ask: 'What is this person's chance of the outcome?'",
    },
    decisionSteps: [
      {
        id: "choose-model",
        type: "single-choice",
        title: "Choose the model family",
        prompt:
          "Which model is the most appropriate starting point for this outcome?",
        hint:
          "Focus on the scale of the outcome before you worry about the predictors.",
        points: 4,
        teachingFocus:
          "The first modelling decision is matching the method to the outcome, not picking the fanciest algorithm.",
        options: [
          {
            id: "linear",
            label: "Linear regression",
            description:
              "Treat the outcome as a continuous score",
            rationale:
              "Linear regression can produce fitted values outside 0 to 1 and is not the standard choice for a binary outcome like yes vs no poor health.",
          },
          {
            id: "logistic",
            label: "Logistic regression",
            description:
              "Model the log-odds of poor self-rated health",
            rationale:
              "This is the strongest answer because the outcome is binary and logistic regression is designed for that setting.",
          },
          {
            id: "cox",
            label: "Cox proportional hazards model",
            description:
              "Model time to poor self-rated health",
            rationale:
              "There is no time-to-event outcome here, so a Cox model is not appropriate.",
          },
          {
            id: "poisson",
            label: "Poisson regression",
            description:
              "Treat the outcome as a count",
            rationale:
              "The outcome is not a count. Modified Poisson has uses, but standard Poisson is not the default answer here.",
          },
        ],
        correctOptionId: "logistic",
      },
      {
        id: "specification-decisions",
        type: "multiple-choice",
        title: "Choose the better modelling decisions",
        prompt:
          "Select all statements that reflect stronger binary-outcome modelling practice.",
        hint:
          "Think about coding, preserving information, and how the model will be interpreted.",
        points: 5,
        teachingFocus:
          "Good logistic regression practice is mostly about disciplined specification and interpretation, not button clicking.",
        options: [
          {
            id: "code-poor-health",
            label: "Code poor self-rated health as 1 so the model targets the event of interest",
            description:
              "Make the event coding explicit",
            rationale:
              "Correct. Clear outcome coding makes the coefficients and odds ratios easier to interpret.",
          },
          {
            id: "continuous-age",
            label: "Keep age continuous initially and check whether a non-linear pattern is plausible",
            description:
              "Avoid reflexive categorisation",
            rationale:
              "Correct. Turning age into arbitrary categories can throw away information and hide shape.",
          },
          {
            id: "categorise-loneliness",
            label: "Split loneliness into tertiles immediately because categories are simpler",
            description:
              "Categorisation is always easier",
            rationale:
              "Incorrect. Categories can make communication easier, but automatic categorisation can cost information and obscure non-linearity.",
          },
          {
            id: "communicate-probabilities",
            label: "Translate the model into predicted probabilities for example patient profiles",
            description:
              "Move from relative effects to absolute chances",
            rationale:
              "Correct. Predicted probabilities are often more intuitive for applied audiences than odds ratios alone.",
          },
          {
            id: "odds-equals-risk",
            label: "Explain each odds ratio as if it were a risk ratio",
            description:
              "Use whichever phrasing feels simplest",
            rationale:
              "Incorrect. Odds ratios and risk ratios are not the same thing.",
          },
        ],
        correctOptionIds: [
          "code-poor-health",
          "continuous-age",
          "communicate-probabilities",
        ],
      },
      {
        id: "interpret-output",
        type: "single-choice",
        title: "Interpret the model output",
        prompt:
          "Which statement is the strongest plain-English interpretation of the mock model output?",
        hint:
          "Avoid claiming causation or pretending an odds ratio is a probability difference.",
        points: 4,
        teachingFocus:
          "Interpretation should stay close to what the model estimated and to what the audience needs to understand.",
        options: [
          {
            id: "or-is-risk",
            label:
              "Difficulty climbing stairs makes poor health 2.4 times as likely",
            description:
              "Treat the odds ratio as a risk ratio",
            rationale:
              "This overstates what the odds ratio means and blurs the difference between odds and probability.",
          },
          {
            id: "probability-profiles",
            label:
              "The model suggests that a higher-risk profile has a much higher predicted chance of poor health than a lower-risk profile, from about 14% to about 57%",
            description:
              "Use predicted probabilities for communication",
            rationale:
              "This is the strongest answer because it stays close to the model while using language that is easier for many audiences to understand.",
          },
          {
            id: "causal-claim",
            label:
              "Loneliness causes poor health because its odds ratio is above 1",
            description:
              "Move straight from association to causation",
            rationale:
              "The model shows an association, not proof of a causal effect.",
          },
          {
            id: "ignore-ci",
            label:
              "The main lesson is that the coefficients are all positive, so uncertainty does not matter",
            description:
              "Ignore interval estimates",
            rationale:
              "Confidence intervals matter because they show the precision of the estimate.",
          },
        ],
        correctOptionId: "probability-profiles",
      },
      {
        id: "why-probabilities-help",
        type: "single-choice",
        title: "Why do predicted probabilities help?",
        prompt:
          "Why are predicted probabilities often easier to communicate than odds ratios?",
        hint:
          "Ask what a supervisor or clinician is likely to picture from each metric.",
        points: 3,
        teachingFocus:
          "Statistical communication is part of good analysis, not a cosmetic add-on.",
        options: [
          {
            id: "more-significant",
            label:
              "Predicted probabilities are statistically more significant than odds ratios",
            description:
              "Communication improves because the numbers are stronger",
            rationale:
              "Predicted probabilities are not automatically more significant. They are often easier to interpret because they sit on an absolute scale.",
          },
          {
            id: "absolute-chance",
            label:
              "They express the estimated chance of the outcome for a person or profile, which is easier to picture than a change in odds",
            description:
              "Use an absolute scale when possible",
            rationale:
              "Correct. Many audiences find absolute chances more intuitive than odds.",
          },
          {
            id: "replace-model",
            label:
              "They mean you no longer need to report the regression model",
            description:
              "Probabilities make the model unnecessary",
            rationale:
              "Predicted probabilities complement the model output rather than replacing it entirely.",
          },
          {
            id: "remove-confounding",
            label:
              "They automatically solve confounding problems in the regression",
            description:
              "The communication metric fixes the causal design",
            rationale:
              "Communication choices do not repair model misspecification or confounding.",
          },
        ],
        correctOptionId: "absolute-chance",
      },
    ],
    finalSummary: {
      plainEnglish:
        "For a binary outcome such as poor self-rated health, logistic regression is a sensible starting model. Strong practice includes clear outcome coding, careful handling of continuous predictors, and translating results into predicted probabilities for realistic profiles.",
      strongerAnalysisPath: [
        "Use logistic regression because the outcome is binary.",
        "Code the event of interest clearly and inspect how each predictor is represented.",
        "Keep continuous predictors continuous unless there is a strong reason not to.",
        "Report odds ratios with confidence intervals, then translate key findings into predicted probabilities for communication.",
      ],
      keyTakeaways: [
        "Odds ratios are not the same as risk ratios.",
        "Predicted probabilities help many audiences grasp what the model implies in absolute terms.",
        "Categorising continuous predictors by default can weaken the analysis.",
      ],
    },
    aiTutor: {
      summary:
        "The future AI Tutor will walk through output interpretation line by line and convert technical regression language into audience-specific explanations.",
      futureCapabilities: [
        "Explain why an odds ratio can feel unintuitive and when that matters.",
        "Offer alternative plain-English summaries for clinicians, students, or supervisors.",
        "Suggest where non-linearity checks might be worth adding.",
      ],
      mockPrompts: [
        "How would I explain odds vs probability to a non-statistical collaborator?",
        "When is it acceptable to categorise a continuous predictor anyway?",
      ],
    },
  },
  {
    slug: "odds-of-hospital-admission",
    trackSlug: "binary-outcomes",
    title: "Estimating Odds of Hospital Admission",
    shortDescription:
      "Build and interpret a logistic regression model for 12-month hospital admission in an ageing cohort.",
    researchContext: [
      "An ageing cohort study recorded whether participants had at least one unplanned hospital admission during the 12 months after baseline.",
      "The research team wants a model that is interpretable, clinically credible, and careful about outcome coding and covariate specification.",
    ],
    datasetSummary: [
      { label: "Study design", value: "Prospective cohort with 12-month binary outcome" },
      { label: "Sample", value: "1,560 older adults living in the community" },
      {
        label: "Outcome",
        value: "Any unplanned hospital admission within 12 months: yes / no",
      },
      {
        label: "Candidate predictors",
        value:
          "Age, frailty category, prior admissions, deprivation score, home support",
      },
      {
        label: "Aim",
        value:
          "Estimate associations and communicate them clearly to a service-planning audience",
      },
    ],
    researchQuestion:
      "What are the strongest modelling and interpretation choices for a binary hospital-admission outcome?",
    estimatedMinutes: 10,
    difficulty: "Intermediate",
    learningObjectives: [
      "Keep outcome coding and reference groups explicit.",
      "Recognise the difference between confounder adjustment and arbitrary covariate stuffing.",
      "Translate regression output into useful service-planning language.",
    ],
    focusAreas: [
      "Outcome coding",
      "Categorical vs continuous predictors",
      "Confounding in regression",
      "Odds ratios vs probabilities",
    ],
    regressionOutput: {
      title: "Illustrative admission model",
      description:
        "The model estimates odds of at least one unplanned admission within 12 months.",
      rows: [
        {
          predictor: "Age (per 5 years)",
          coefficient: "0.12",
          oddsRatio: "1.13",
          confidenceInterval: "1.04 to 1.23",
          interpretation:
            "Older age is associated with higher odds of admission, after adjusting for the other variables.",
        },
        {
          predictor: "Moderate or severe frailty",
          coefficient: "0.76",
          oddsRatio: "2.14",
          confidenceInterval: "1.74 to 2.63",
          interpretation:
            "Participants with moderate or severe frailty have higher odds of admission than those in the fit or mildly frail reference group.",
        },
        {
          predictor: "Prior admissions (per admission)",
          coefficient: "0.44",
          oddsRatio: "1.55",
          confidenceInterval: "1.39 to 1.73",
          interpretation:
            "Each additional admission in the prior year is associated with higher odds of another admission.",
        },
        {
          predictor: "High deprivation score",
          coefficient: "0.29",
          oddsRatio: "1.34",
          confidenceInterval: "1.10 to 1.63",
          interpretation:
            "Higher deprivation is associated with higher odds of admission in this adjusted model.",
        },
      ],
      predictedProfiles: [
        {
          label: "72-year-old, mildly frail, no prior admissions",
          probability: 0.12,
          explanation:
            "The model predicts about a 12% chance of an unplanned admission over 12 months.",
        },
        {
          label: "84-year-old, moderate frailty, two prior admissions, high deprivation",
          probability: 0.46,
          explanation:
            "The higher-risk profile has an estimated 46% chance of admission, which is often easier for planning discussions than a sequence of odds ratios.",
        },
      ],
      communicationNote:
        "For service planning, probabilities often answer the practical question more directly than odds ratios: how many admissions might we expect in groups with different risk profiles?",
    },
    decisionSteps: [
      {
        id: "event-coding",
        type: "single-choice",
        title: "Code the event explicitly",
        prompt:
          "Which coding choice makes interpretation clearest for this analysis?",
        hint:
          "The model coefficients are easier to explain when the event of interest is coded as 1.",
        points: 4,
        teachingFocus:
          "Outcome coding should never be left implicit in binary-outcome models.",
        options: [
          {
            id: "admission-yes",
            label: "Code at least one unplanned admission as 1",
            description:
              "Make the event of interest explicit",
            rationale:
              "Correct. Coding the event of interest as 1 makes the odds ratios easier to describe.",
          },
          {
            id: "no-admission-yes",
            label: "Code no admission as 1 because the healthier group is larger",
            description:
              "Let prevalence drive coding",
            rationale:
              "That would work mathematically, but it makes interpretation less intuitive because the model would target the absence of admission.",
          },
          {
            id: "depends-software",
            label: "Let the software decide automatically",
            description:
              "Coding is only a technical detail",
            rationale:
              "Outcome coding is not a minor detail because it changes the direction and interpretation of the coefficients.",
          },
          {
            id: "two-models",
            label: "Fit one model each way and report whichever is easier",
            description:
              "Use dual coding for flexibility",
            rationale:
              "Switching codings after the fact creates avoidable confusion.",
          },
        ],
        correctOptionId: "admission-yes",
      },
      {
        id: "specification-choices",
        type: "multiple-choice",
        title: "Pick the stronger specification choices",
        prompt:
          "Which modelling choices are most defensible here?",
        hint:
          "Look for decisions that preserve information and match the scientific role of the variables.",
        points: 5,
        teachingFocus:
          "Binary outcome modelling still requires judgement about variable form and the purpose of adjustment.",
        options: [
          {
            id: "continuous-age",
            label: "Keep age continuous at first rather than making arbitrary age bands",
            description:
              "Preserve information",
            rationale:
              "Correct. Age bands are easy to describe but can waste information if chosen mechanically.",
          },
          {
            id: "frailty-category",
            label: "Use frailty as a categorical predictor if the categories have clinical meaning",
            description:
              "Reflect the measurement scale",
            rationale:
              "Correct. Frailty categories can be reasonable when they are part of the instrument and align with clinical interpretation.",
          },
          {
            id: "prior-admissions-ignore",
            label: "Drop prior admissions because they are too predictive",
            description:
              "Strong predictors should be removed",
            rationale:
              "Incorrect. Prior admissions can be an important covariate rather than a reason to discard the variable.",
          },
          {
            id: "deprivation-confounding",
            label: "Consider deprivation as a possible confounder rather than a decorative extra variable",
            description:
              "Match covariates to a causal or substantive role",
            rationale:
              "Correct. If deprivation influences multiple predictors and the outcome, it can play an important adjustment role.",
          },
          {
            id: "or-equals-probability",
            label: "Interpret every odds ratio as a direct increase in probability",
            description:
              "Simplify by ignoring the distinction",
            rationale:
              "Incorrect. Odds ratios are not direct probability differences.",
          },
        ],
        correctOptionIds: [
          "continuous-age",
          "frailty-category",
          "deprivation-confounding",
        ],
      },
      {
        id: "best-communication",
        type: "single-choice",
        title: "Communicate the results",
        prompt:
          "A service manager asks what the model means in practice. Which answer is strongest?",
        hint:
          "Think about what a planning audience usually needs to act on.",
        points: 4,
        teachingFocus:
          "Service audiences often need estimated chances for realistic profiles, not only relative measures.",
        options: [
          {
            id: "list-ors",
            label:
              "Report the odds ratios only because regression audiences should understand them",
            description:
              "Keep the presentation technical",
            rationale:
              "That is often not enough for applied decision-making.",
          },
          {
            id: "profile-probabilities",
            label:
              "Show predicted probabilities for realistic profiles, alongside the regression output",
            description:
              "Translate the model into absolute chances",
            rationale:
              "Correct. This keeps the statistical detail while making the findings usable for planning and communication.",
          },
          {
            id: "causal-claim",
            label:
              "Say that frailty causes admission because its odds ratio is above 2",
            description:
              "Turn association into causation",
            rationale:
              "A regression coefficient alone does not prove causation.",
          },
          {
            id: "drop-ci",
            label:
              "Ignore the confidence intervals because the point estimates are easier to remember",
            description:
              "Avoid clutter",
            rationale:
              "Confidence intervals are part of the result and should not be discarded.",
          },
        ],
        correctOptionId: "profile-probabilities",
      },
      {
        id: "workflow-order",
        type: "ordering",
        title: "Order the workflow",
        prompt:
          "Put these binary-outcome modelling steps in the strongest order.",
        hint:
          "Define the outcome carefully before you start translating results for end users.",
        points: 4,
        teachingFocus:
          "A good workflow moves from outcome definition to specification to fitting to communication.",
        items: [
          {
            id: "define-outcome",
            label: "Define and code the outcome",
            description:
              "Be explicit about the event and reference category",
            rationale:
              "Clear coding comes first.",
          },
          {
            id: "inspect-predictors",
            label: "Decide how each predictor should enter the model",
            description:
              "Continuous, categorical, or transformed",
            rationale:
              "Predictor form should be considered before fitting.",
          },
          {
            id: "fit-model",
            label: "Fit and check the logistic regression model",
            description:
              "Estimate coefficients and uncertainty",
            rationale:
              "Model fitting follows the design decisions.",
          },
          {
            id: "communicate",
            label: "Translate findings into probabilities for target audiences",
            description:
              "Use example profiles and plain English",
            rationale:
              "Communication is the final step once the model is fit.",
          },
        ],
        correctOrder: [
          "define-outcome",
          "inspect-predictors",
          "fit-model",
          "communicate",
        ],
      },
    ],
    finalSummary: {
      plainEnglish:
        "A good admission model keeps the event coding explicit, represents predictors thoughtfully, and converts the fitted model into predicted probabilities that can inform service planning.",
      strongerAnalysisPath: [
        "Code admission as the event of interest.",
        "Choose predictor forms that preserve information and reflect measurement meaning.",
        "Use covariates because they matter scientifically, not because they are merely available.",
        "Pair odds ratios with predicted probabilities for realistic patient profiles.",
      ],
      keyTakeaways: [
        "Outcome coding affects the direction of every regression coefficient.",
        "Binary regression is not just about fitting a model; it is also about communicating it properly.",
        "Confounders and clinically meaningful covariates deserve justification, not automatic inclusion.",
      ],
    },
    aiTutor: {
      summary:
        "The future AI Tutor will turn model output into service-planning language and flag when your interpretation drifts from odds to probability without explanation.",
      futureCapabilities: [
        "Suggest profile-based probability summaries for reports or slide decks.",
        "Point out when a predictor form seems arbitrary.",
        "Coach you on communicating uncertainty without overwhelming the audience.",
      ],
      mockPrompts: [
        "How do I explain an odds ratio of 2.14 without sounding misleading?",
        "Why might age categories be less attractive than a continuous age term here?",
      ],
    },
  },
];

