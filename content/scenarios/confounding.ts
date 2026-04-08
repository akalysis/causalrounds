import type { Scenario } from "@/lib/scenarios/types";

export const confoundingScenarios: Scenario[] = [
  {
    slug: "physical-activity-frailty",
    trackSlug: "confounding",
    title: "Physical Activity and Frailty",
    shortDescription:
      "Work through an observational cohort study and choose a defensible adjustment strategy without overadjusting.",
    researchContext: [
      "A prospective ageing study followed 1,240 community-dwelling adults aged 70 years and older for two years.",
      "Investigators want to estimate the total effect of baseline moderate physical activity on frailty progression. Because the data are observational, the core challenge is deciding which variables help remove confounding and which ones create new bias.",
    ],
    datasetSummary: [
      { label: "Study design", value: "Prospective observational cohort" },
      { label: "Sample", value: "1,240 adults aged 70+" },
      {
        label: "Exposure",
        value: "Weekly hours of moderate physical activity at baseline",
      },
      {
        label: "Outcome",
        value: "Frailty progression over 24 months",
      },
      {
        label: "Candidate variables",
        value:
          "Age, chronic pain, hand-grip strength at 12 months, falls clinic attendance, eye colour",
      },
    ],
    researchQuestion:
      "What is the total effect of baseline physical activity on later frailty progression?",
    estimatedMinutes: 12,
    difficulty: "Foundational",
    learningObjectives: [
      "Separate exposure, outcome, confounders, mediators, colliders, and irrelevant variables.",
      "Choose an adjustment set that matches a total-effect question.",
      "Recognise why overadjustment can move an estimate away from the causal target.",
    ],
    focusAreas: [
      "Exposure vs outcome",
      "Confounders",
      "Mediators",
      "Colliders",
      "Overadjustment",
      "DAG-informed thinking",
    ],
    decisionSteps: [
      {
        id: "classify-variables",
        type: "variable-classification",
        title: "Classify the candidate variables",
        prompt:
          "Assign each variable to the role it most plausibly plays in this study.",
        hint:
          "Think about whether a variable comes before the exposure, sits on the pathway after the exposure, or is caused by both the exposure and the outcome process.",
        points: 6,
        teachingFocus:
          "A causal diagram is useful because it forces you to decide what job each variable is doing before you start adjusting for everything available.",
        categories: [
          "exposure",
          "outcome",
          "confounder",
          "mediator",
          "collider",
          "irrelevant",
        ],
        variables: [
          {
            id: "activity",
            label: "Weekly moderate physical activity",
            description: "Hours per week reported at baseline",
            rationale:
              "This is the exposure because it is the variable whose effect the study wants to estimate.",
          },
          {
            id: "frailty",
            label: "Frailty progression by 24 months",
            description: "Change in a validated frailty index",
            rationale:
              "This is the outcome because it is the endpoint the investigators want to explain.",
          },
          {
            id: "age",
            label: "Age",
            description: "Baseline age in years",
            rationale:
              "Older participants tend to be less active and are also at higher risk of frailty, so age is a confounder.",
          },
          {
            id: "pain",
            label: "Chronic musculoskeletal pain",
            description: "Baseline pain limiting movement",
            rationale:
              "Pain can reduce activity and also increase later frailty risk, so it is a confounder.",
          },
          {
            id: "grip",
            label: "Hand-grip strength at 12 months",
            description: "Measured after baseline activity was recorded",
            rationale:
              "If activity improves muscle strength and strength then influences frailty, hand-grip strength is a mediator.",
          },
          {
            id: "clinic",
            label: "Falls clinic attendance",
            description:
              "Referral is more likely in people already showing early frailty signs and in those who are inactive",
            rationale:
              "This can act as a collider because both low activity and early frailty processes influence referral.",
          },
          {
            id: "eyes",
            label: "Eye colour",
            description: "Recorded in the demographic profile",
            rationale:
              "Eye colour has no obvious role in the causal story here, so it is irrelevant for this estimand.",
          },
        ],
        correctAssignments: {
          activity: "exposure",
          frailty: "outcome",
          age: "confounder",
          pain: "confounder",
          grip: "mediator",
          clinic: "collider",
          eyes: "irrelevant",
        },
      },
      {
        id: "total-effect-brief",
        type: "info",
        title: "Mini debrief: total effect vs direct effect",
        prompt: "Pause before you model.",
        body:
          "The question asks for the total effect of physical activity on frailty progression. That means you should not adjust away mechanisms that carry part of the effect, such as later muscle strength, unless you intentionally switch to a different estimand such as a direct effect.",
        takeaway:
          "The right adjustment set depends on the causal question, not on a habit of including every available variable.",
        points: 0,
        teachingFocus:
          "Estimands matter. A good model for one question can be the wrong model for another.",
      },
      {
        id: "choose-adjustment-set",
        type: "single-choice",
        title: "Choose the adjustment set",
        prompt:
          "Which option best matches the total-effect question and the causal story above?",
        hint:
          "Adjust for common causes of exposure and outcome. Avoid blocking the causal pathway or conditioning on a collider.",
        points: 4,
        teachingFocus:
          "A parsimonious, well-justified set is usually better than a crowded model with post-exposure variables.",
        options: [
          {
            id: "all-variables",
            label:
              "Adjust for age, pain, hand-grip strength, and falls clinic attendance",
            description:
              "Use every clinically relevant variable to be safe",
            rationale:
              "This overadjusts by conditioning on a mediator and a collider. More variables do not automatically mean less bias.",
          },
          {
            id: "age-pain",
            label: "Adjust for age and chronic pain",
            description:
              "Control for baseline common causes only",
            rationale:
              "This is the strongest answer because age and pain are plausible confounders, while grip strength and clinic attendance should stay out of a total-effect model.",
          },
          {
            id: "grip-only",
            label: "Adjust only for hand-grip strength",
            description:
              "Use the most direct biological predictor of frailty",
            rationale:
              "Grip strength is downstream of activity in this story, so adjusting for it blocks part of the effect you want to estimate.",
          },
          {
            id: "none",
            label: "Adjust for nothing",
            description:
              "Unadjusted models are simpler and easier to explain",
            rationale:
              "Simplicity is not enough when confounding is plausible. Age and pain would likely bias an unadjusted estimate.",
          },
        ],
        correctOptionId: "age-pain",
      },
      {
        id: "overadjustment-consequences",
        type: "multiple-choice",
        title: "Why is overadjustment a problem here?",
        prompt:
          "Select all statements that correctly explain why adding hand-grip strength and falls clinic attendance would be risky.",
        hint:
          "One variable sits on the pathway, and one is influenced by both inactivity and early frailty processes.",
        points: 5,
        teachingFocus:
          "Bias can be introduced either by blocking part of the causal pathway or by opening a spurious path through a collider.",
        options: [
          {
            id: "blocks-pathway",
            label: "Adjusting for hand-grip strength can block part of the activity effect",
            description: "It may remove a genuine mechanism",
            rationale:
              "Correct. If activity changes muscle strength and muscle strength affects frailty, controlling for grip strength pulls part of the real effect out of the estimate.",
          },
          {
            id: "collider-bias",
            label: "Adjusting for falls clinic attendance can induce collider bias",
            description:
              "It can open a path you did not want",
            rationale:
              "Correct. Clinic attendance can be caused by both low activity and early frailty processes, so conditioning on it may create a misleading association.",
          },
          {
            id: "always-more-precision",
            label: "Adding these variables always improves causal precision",
            description:
              "More predictors are always safer",
            rationale:
              "Incorrect. Additional variables can reduce precision or add bias if they are not part of a defensible adjustment strategy.",
          },
          {
            id: "changes-estimand",
            label: "Including a mediator can shift the model toward a direct-effect question",
            description:
              "The target estimate changes",
            rationale:
              "Correct. Once you control for a mediator, you are no longer targeting the original total-effect question.",
          },
        ],
        correctOptionIds: ["blocks-pathway", "collider-bias", "changes-estimand"],
      },
      {
        id: "analysis-order",
        type: "ordering",
        title: "Order the analysis decisions",
        prompt:
          "Put these actions in the strongest sequence for a causal analysis.",
        hint:
          "The model should come after the question and the causal story, not before them.",
        points: 4,
        teachingFocus:
          "A disciplined workflow protects you from letting software defaults define the science question.",
        items: [
          {
            id: "question",
            label: "State the estimand",
            description:
              "Decide whether you want a total effect or something narrower",
            rationale:
              "Start by naming the question so you know what your analysis is trying to recover.",
          },
          {
            id: "dag",
            label: "Sketch the causal story",
            description:
              "Map exposure, outcome, confounders, mediators, and colliders",
            rationale:
              "The DAG or causal sketch comes before model fitting because it informs the adjustment set.",
          },
          {
            id: "adjustment",
            label: "Choose the adjustment set",
            description:
              "Select variables that match the estimand",
            rationale:
              "Once you understand the causal structure, you can choose a defensible adjustment set.",
          },
          {
            id: "model",
            label: "Fit and interpret the model",
            description:
              "Estimate the association using the chosen variables",
            rationale:
              "Model fitting is the last step, not the first.",
          },
        ],
        correctOrder: ["question", "dag", "adjustment", "model"],
      },
    ],
    finalSummary: {
      plainEnglish:
        "A stronger analysis would compare participants with similar ages and pain levels, then estimate how baseline activity relates to later frailty without controlling away the mechanisms through which activity could work.",
      strongerAnalysisPath: [
        "Define the estimand as the total effect of baseline physical activity on later frailty progression.",
        "Use a causal diagram or explicit causal story to classify candidate variables.",
        "Adjust for baseline confounders such as age and chronic pain.",
        "Avoid controlling for post-exposure mediators or colliders such as later grip strength and falls clinic attendance.",
      ],
      keyTakeaways: [
        "Confounders should usually be measured before the exposure or at baseline.",
        "Mediators are not automatic adjustment variables when the target is a total effect.",
        "Colliders can create bias even when they look clinically relevant.",
      ],
    },
    aiTutor: {
      summary:
        "The future AI Tutor will discuss your variable classifications, point out where your causal story drifted, and suggest a cleaner adjustment set without giving away the answer immediately.",
      futureCapabilities: [
        "Ask you to justify each variable role in plain English.",
        "Generate a draft DAG explanation based on your choices.",
        "Adapt hints when you repeatedly confuse mediators and colliders.",
      ],
      mockPrompts: [
        "Why is falls clinic attendance not a routine adjustment variable here?",
        "What changes if I want the direct effect instead of the total effect?",
      ],
    },
  },
  {
    slug: "social-isolation-depression",
    trackSlug: "confounding",
    title: "Social Isolation and Depression",
    shortDescription:
      "Decide which baseline variables help estimate the effect of social isolation on later depression in older adults.",
    researchContext: [
      "Researchers followed 980 adults aged 65 years and older for 18 months after a baseline community survey.",
      "They want to estimate how baseline social isolation affects later depressive symptoms. Several candidate variables are available, but some are causes of both isolation and depression while others sit after the exposure or are caused by the referral process.",
    ],
    datasetSummary: [
      { label: "Study design", value: "Community cohort with 18-month follow-up" },
      { label: "Sample", value: "980 adults aged 65+" },
      {
        label: "Exposure",
        value: "High vs low social isolation at baseline",
      },
      {
        label: "Outcome",
        value: "Clinically important depressive symptoms at follow-up",
      },
      {
        label: "Candidate variables",
        value:
          "Mobility limitation, prior depression history, bereavement, community participation, geriatric psychiatry referral",
      },
    ],
    researchQuestion:
      "How should the team adjust the analysis to estimate the total effect of baseline social isolation on later depression?",
    estimatedMinutes: 10,
    difficulty: "Intermediate",
    learningObjectives: [
      "Distinguish baseline confounders from downstream variables.",
      "Recognise when a clinically sensible variable is still a bad adjustment choice.",
      "Use DAG-style reasoning when appraising an observational paper.",
    ],
    focusAreas: [
      "Confounder selection",
      "Mediators vs colliders",
      "Total effect",
      "Critical appraisal",
    ],
    decisionSteps: [
      {
        id: "choose-confounders",
        type: "multiple-choice",
        title: "Select the best baseline confounders",
        prompt:
          "Which variables are the strongest candidates to adjust for if the goal is the total effect of baseline social isolation on later depression?",
        hint:
          "Look for common causes of both isolation and later depression that are measured before the exposure or clearly pre-date it.",
        points: 5,
        teachingFocus:
          "The best confounders are common causes, not merely strong predictors of the outcome.",
        options: [
          {
            id: "mobility",
            label: "Mobility limitation",
            description:
              "Reduced mobility can limit social contact and affect mood",
            rationale:
              "Correct. Mobility limitation can plausibly increase isolation and also worsen depressive symptoms.",
          },
          {
            id: "prior-depression",
            label: "Prior depression history",
            description:
              "A past history of depression before baseline",
            rationale:
              "Correct. Previous depression can shape social engagement and future depressive symptoms.",
          },
          {
            id: "bereavement",
            label: "Recent bereavement",
            description:
              "Loss of a spouse or close friend before baseline",
            rationale:
              "Correct. Bereavement can increase isolation and also increase the risk of later depression.",
          },
          {
            id: "community",
            label: "Community participation measured 9 months later",
            description:
              "Attendance at clubs and local groups after baseline",
            rationale:
              "Incorrect for a total-effect model. Reduced participation may sit on the pathway from isolation to depression.",
          },
          {
            id: "referral",
            label: "Referral to geriatric psychiatry during follow-up",
            description:
              "Referral is triggered by emerging symptoms and family concern",
            rationale:
              "Incorrect. Referral is likely downstream of the evolving outcome process and can behave like a collider.",
          },
        ],
        correctOptionIds: ["mobility", "prior-depression", "bereavement"],
      },
      {
        id: "identify-collider",
        type: "single-choice",
        title: "Spot the collider",
        prompt:
          "Which variable is the clearest example of a collider in this setting?",
        hint:
          "A collider is influenced by two processes and should usually not be conditioned on.",
        points: 4,
        teachingFocus:
          "Colliders are often service-use or referral variables that look informative but are created by the care pathway itself.",
        options: [
          {
            id: "mobility",
            label: "Mobility limitation",
            description:
              "Common cause measured before baseline",
            rationale:
              "Mobility limitation is better thought of as a confounder, not a collider.",
          },
          {
            id: "community",
            label: "Community participation at 9 months",
            description:
              "Likely part of the pathway after baseline isolation",
            rationale:
              "This is more plausibly a mediator because isolation can reduce participation, which can then affect depression.",
          },
          {
            id: "referral",
            label: "Referral to geriatric psychiatry",
            description:
              "Triggered by emerging symptoms and social concern",
            rationale:
              "This is the strongest collider example because both worsening depressive symptoms and social circumstances can influence referral.",
          },
          {
            id: "bereavement",
            label: "Recent bereavement",
            description:
              "A pre-baseline life event",
            rationale:
              "Bereavement can be a confounder, not a collider.",
          },
        ],
        correctOptionId: "referral",
      },
      {
        id: "best-interpretation",
        type: "single-choice",
        title: "Choose the strongest interpretation",
        prompt:
          "A paper adjusts for mobility limitation, prior depression, bereavement, community participation, and referral. What is the best critique?",
        hint:
          "Not every predictor belongs in a total-effect analysis.",
        points: 4,
        teachingFocus:
          "Critical appraisal is not about counting variables. It is about whether the variables support or distort the question being asked.",
        options: [
          {
            id: "good-because-many",
            label:
              "The paper is strong because it adjusted for many psychosocial variables",
            description:
              "A longer model is always safer",
            rationale:
              "Quantity is not the same as quality. The paper may have controlled for variables that distort the causal target.",
          },
          {
            id: "mediators-and-colliders",
            label:
              "The paper may have overadjusted by including a mediator and a collider",
            description:
              "The adjustment set may not match the total-effect question",
            rationale:
              "This is the strongest critique. Community participation is likely downstream, and referral can induce collider bias.",
          },
          {
            id: "need-odds-ratio",
            label:
              "The main problem is that the paper reports odds ratios instead of probabilities",
            description:
              "Communication is more important than confounding",
            rationale:
              "Communication matters, but the more fundamental issue here is the causal structure of the adjustment set.",
          },
          {
            id: "unadjusted-best",
            label:
              "The paper should have avoided all adjustment because psychosocial data are noisy",
            description:
              "Measurement error means no adjustment is preferable",
            rationale:
              "That goes too far. Imperfect measurement does not mean confounding disappears.",
          },
        ],
        correctOptionId: "mediators-and-colliders",
      },
      {
        id: "appraisal-order",
        type: "ordering",
        title: "Order the appraisal questions",
        prompt:
          "When reading an observational paper like this one, what is the best order of questions to ask?",
        hint:
          "Start with the science question before you decide whether the model was sensible.",
        points: 4,
        teachingFocus:
          "Strong appraisal moves from question, to causal assumptions, to adjustment choices, to interpretation.",
        items: [
          {
            id: "estimand",
            label: "What causal question is the study asking?",
            description:
              "Clarify the target effect before inspecting the model",
            rationale:
              "You cannot judge adjustment choices until you know the estimand.",
          },
          {
            id: "structure",
            label: "Which variables are likely confounders, mediators, or colliders?",
            description:
              "Map the likely causal roles",
            rationale:
              "This is the step where DAG-style thinking enters the appraisal.",
          },
          {
            id: "model",
            label: "Did the model match that causal structure?",
            description:
              "Check whether the adjustment set fits the question",
            rationale:
              "Only after the causal roles are clear can you assess the model.",
          },
          {
            id: "interpretation",
            label: "How should the adjusted association be interpreted?",
            description:
              "Decide what the result can and cannot support",
            rationale:
              "Interpretation comes after the methodological choices have been appraised.",
          },
        ],
        correctOrder: ["estimand", "structure", "model", "interpretation"],
      },
    ],
    finalSummary: {
      plainEnglish:
        "A stronger paper would adjust for pre-baseline common causes such as mobility limitation, prior depression, and bereavement, while avoiding downstream variables that either transmit the effect or are created by the referral pathway.",
      strongerAnalysisPath: [
        "Define the target as the total effect of baseline isolation on later depressive symptoms.",
        "Adjust for defensible baseline confounders that influence both isolation and depression.",
        "Avoid adjusting for downstream participation measures or care-pathway variables such as referral.",
        "Interpret the adjusted estimate as conditional on the causal assumptions, not as proof of causation.",
      ],
      keyTakeaways: [
        "Service-use variables often create collider problems in observational health research.",
        "A mediator is not wrong in every analysis, but it is wrong for many total-effect questions.",
        "Critical appraisal starts with the estimand, not with the software output.",
      ],
    },
    aiTutor: {
      summary:
        "The future AI Tutor will help you rehearse a paper appraisal out loud and challenge vague statements like 'we adjusted for everything important.'",
      futureCapabilities: [
        "Simulate a supervisor asking why each variable belongs in the model.",
        "Highlight where your critique mixes up prediction and causal inference.",
        "Offer plain-English rewrites of technical causal reasoning.",
      ],
      mockPrompts: [
        "Why is referral a collider rather than just a useful severity marker?",
        "How would the answer change if I wanted a direct effect through routes other than participation?",
      ],
    },
  },
];

