import type { Scenario } from "@/lib/scenarios/types";

export const survivalScenarios: Scenario[] = [
  {
    slug: "time-to-care-home-admission",
    trackSlug: "survival",
    title: "Time to Care-Home Admission",
    shortDescription:
      "Use follow-up time, censoring, Kaplan-Meier curves, and hazard ratios to analyse care-home admission properly.",
    researchContext: [
      "A gerontology study followed 860 older adults living in the community after a baseline frailty assessment.",
      "The outcome is time from baseline to first permanent care-home admission. Some participants never enter a care home during follow-up, and others leave the study or die before an admission occurs.",
    ],
    datasetSummary: [
      { label: "Study design", value: "Prospective cohort with time-to-event outcome" },
      { label: "Sample", value: "860 adults aged 75+" },
      {
        label: "Outcome",
        value: "Time to first permanent care-home admission",
      },
      {
        label: "Follow-up",
        value: "Up to 36 months, with variable follow-up time",
      },
      {
        label: "Comparison groups",
        value: "Low frailty vs moderate/high frailty at baseline",
      },
    ],
    researchQuestion:
      "Why do time-to-event methods give a better answer than a simple admitted/not admitted analysis?",
    estimatedMinutes: 12,
    difficulty: "Foundational",
    learningObjectives: [
      "Recognise why varying follow-up time pushes you toward survival analysis.",
      "Understand basic censoring logic.",
      "Interpret Kaplan-Meier curves and hazard ratios in plain English.",
    ],
    focusAreas: [
      "Time-to-event methods",
      "Censoring",
      "Kaplan-Meier",
      "Cox model basics",
      "Hazard ratios",
    ],
    survivalPlot: {
      title: "Kaplan-Meier style plot: remaining free of care-home admission",
      description:
        "The curves show the estimated proportion of participants who have not yet entered a care home at each point in follow-up.",
      xLabel: "Months since baseline",
      yLabel: "Probability of remaining free of care-home admission",
      series: [
        {
          id: "low-frailty",
          label: "Low frailty",
          color: "#245c63",
          data: [
            { time: 0, survival: 1.0 },
            { time: 6, survival: 0.98 },
            { time: 12, survival: 0.95 },
            { time: 18, survival: 0.92 },
            { time: 24, survival: 0.90 },
            { time: 30, survival: 0.88 },
            { time: 36, survival: 0.86 },
          ],
        },
        {
          id: "higher-frailty",
          label: "Moderate/high frailty",
          color: "#b9783f",
          data: [
            { time: 0, survival: 1.0 },
            { time: 6, survival: 0.94 },
            { time: 12, survival: 0.87 },
            { time: 18, survival: 0.80 },
            { time: 24, survival: 0.72 },
            { time: 30, survival: 0.66 },
            { time: 36, survival: 0.60 },
          ],
        },
      ],
      notes: [
        "A lower curve means earlier or more frequent admissions over time.",
        "The gap between curves is visible well before the end of follow-up.",
      ],
    },
    decisionSteps: [
      {
        id: "why-survival",
        type: "single-choice",
        title: "Choose the analysis approach",
        prompt:
          "Why is a time-to-event method more appropriate than analysing only whether admission happened by 36 months?",
        hint:
          "Not everyone is observed for the same length of time, and some participants are censored.",
        points: 4,
        teachingFocus:
          "Survival methods are useful because they use both event status and follow-up time.",
        options: [
          {
            id: "more-events",
            label:
              "Because survival analysis always gives more statistically significant results",
            description:
              "Choose the method with the strongest p-values",
            rationale:
              "That is not the reason. The key issue is handling follow-up time and censoring properly.",
          },
          {
            id: "uses-time",
            label:
              "Because it accounts for when admission happens and for incomplete follow-up",
            description:
              "Use a method that respects event timing",
            rationale:
              "Correct. Time-to-event methods make use of the event time and can handle censoring.",
          },
          {
            id: "same-as-logistic",
            label:
              "Because logistic regression cannot include any covariates",
            description:
              "Logistic models are too simple",
            rationale:
              "Logistic regression can include covariates, but it ignores event timing unless the time dimension is built into the design.",
          },
          {
            id: "only-for-death",
            label:
              "Because survival analysis is required whenever the event is death",
            description:
              "Use it only for mortality studies",
            rationale:
              "Survival analysis is not limited to death. It is appropriate for many time-to-event outcomes, including care-home admission.",
          },
        ],
        correctOptionId: "uses-time",
      },
      {
        id: "censoring-brief",
        type: "info",
        title: "Mini debrief: what censoring means",
        prompt: "Time-to-event methods use partial information.",
        body:
          "A censored participant contributes follow-up time up to the point they leave the study or the study ends, even if the event was never observed. That is why survival methods make fuller use of the data than a simple final yes/no outcome.",
        takeaway:
          "Censoring does not mean missing data in the ordinary sense; it means the event was not observed within the available follow-up window.",
        points: 0,
        teachingFocus:
          "Censoring is about incomplete event observation, not necessarily poor data quality.",
      },
      {
        id: "identify-censoring",
        type: "multiple-choice",
        title: "Identify the censored participants",
        prompt:
          "Which examples represent censoring in this study?",
        hint:
          "Look for people whose event status after a certain point is unknown, not people who definitely had the event.",
        points: 5,
        teachingFocus:
          "Censoring is common in cohort studies and changes how you should analyse the data.",
        options: [
          {
            id: "study-end",
            label: "A participant is still living at home when the study ends at 36 months",
            description:
              "No care-home admission was observed during available follow-up",
            rationale:
              "Correct. This participant is censored at the end of follow-up.",
          },
          {
            id: "moves-away",
            label:
              "A participant moves abroad after 14 months with no recorded admission",
            description:
              "Follow-up stops before the event is observed",
            rationale:
              "Correct. This participant is censored at 14 months.",
          },
          {
            id: "admitted-18",
            label: "A participant enters a care home at 18 months",
            description:
              "The event is observed",
            rationale:
              "Incorrect. This is an event, not censoring.",
          },
          {
            id: "dies-10",
            label: "A participant dies at 10 months before any care-home admission",
            description:
              "Event of interest not observed before follow-up ends for that person",
            rationale:
              "Correct for a simple time-to-care-home-admission analysis. Death before admission means follow-up stops before the event of interest is observed.",
          },
        ],
        correctOptionIds: ["study-end", "moves-away", "dies-10"],
      },
      {
        id: "read-curve",
        type: "single-choice",
        title: "Read the Kaplan-Meier style plot",
        prompt:
          "What is the strongest interpretation of the plotted curves?",
        hint:
          "The y-axis shows the probability of not yet having the event.",
        points: 4,
        teachingFocus:
          "Kaplan-Meier curves describe how event-free survival changes over time.",
        options: [
          {
            id: "same-risk",
            label:
              "The groups have similar admission experience because both curves start at 1.0",
            description:
              "Ignore how the curves separate over time",
            rationale:
              "All Kaplan-Meier curves start at 1.0. The meaningful information is how quickly they drop afterward.",
          },
          {
            id: "higher-frailty-earlier",
            label:
              "Participants with moderate or high frailty enter care homes earlier and more often during follow-up",
            description:
              "The lower curve indicates poorer event-free survival",
            rationale:
              "Correct. The higher-frailty group has a consistently lower probability of remaining free of care-home admission over time.",
          },
          {
            id: "low-frailty-worse",
            label:
              "Low-frailty participants have a higher admission rate because their curve declines more slowly",
            description:
              "Misread the direction of the curve",
            rationale:
              "A slower decline means fewer events, not more.",
          },
          {
            id: "means-median",
            label:
              "The plot shows the average time to care-home admission in each group",
            description:
              "Treat a survival curve as a mean-time graph",
            rationale:
              "Kaplan-Meier curves show event-free probability over time, not the average time directly.",
          },
        ],
        correctOptionId: "higher-frailty-earlier",
      },
      {
        id: "interpret-hr",
        type: "single-choice",
        title: "Interpret the hazard ratio",
        prompt:
          "An adjusted Cox model reports a hazard ratio of 1.68 for moderate/high frailty versus low frailty. Which interpretation is strongest?",
        hint:
          "Stay on the hazard scale and avoid turning the hazard ratio into a fixed probability ratio.",
        points: 4,
        teachingFocus:
          "Hazard ratios compare the rate of event occurrence over time, not a simple cumulative probability ratio.",
        options: [
          {
            id: "always-68-percent-more-probability",
            label:
              "Higher frailty means a 68% higher probability of admission at every time point",
            description:
              "Treat the hazard ratio as a direct probability ratio",
            rationale:
              "A hazard ratio is not the same as a probability ratio at every time point.",
          },
          {
            id: "higher-hazard",
            label:
              "At any given point in follow-up, the higher-frailty group has a higher rate of care-home admission, assuming the Cox model assumptions are reasonable",
            description:
              "Interpret the hazard ratio on the correct scale",
            rationale:
              "Correct. This stays close to what the Cox model estimates.",
          },
          {
            id: "causal-proof",
            label:
              "Frailty causes admission because the hazard ratio is above 1",
            description:
              "Move straight from association to proof",
            rationale:
              "The hazard ratio alone does not prove causation.",
          },
          {
            id: "no-follow-up-matter",
            label:
              "The hazard ratio means follow-up time no longer matters",
            description:
              "Ignore the time dimension once the model is fit",
            rationale:
              "Follow-up time is central to the meaning of the hazard ratio.",
          },
        ],
        correctOptionId: "higher-hazard",
      },
    ],
    finalSummary: {
      plainEnglish:
        "Because care-home admission can happen at different times and not everyone is observed equally long, survival analysis gives a richer and more defensible answer than a simple admitted/not admitted comparison.",
      strongerAnalysisPath: [
        "Use time-to-event methods because both the event and the follow-up time matter.",
        "Treat end-of-study non-events and loss to follow-up as censoring rather than discarding them.",
        "Use Kaplan-Meier curves to visualise how event-free survival changes over time.",
        "Use a Cox model to estimate adjusted hazard ratios when a proportional hazards approach is reasonable.",
      ],
      keyTakeaways: [
        "Censoring still contributes information up to the censoring time.",
        "Kaplan-Meier curves show the probability of remaining event free over time.",
        "Hazard ratios compare event rates over follow-up, not fixed probability differences.",
      ],
    },
    aiTutor: {
      summary:
        "The future AI Tutor will explain censoring case by case and help you rehearse hazard-ratio language that stays statistically honest.",
      futureCapabilities: [
        "Animate how individual follow-up histories contribute to a Kaplan-Meier curve.",
        "Check whether your hazard-ratio interpretation has drifted into probability language.",
        "Help plan a simple verbal explanation for a supervision meeting or teaching session.",
      ],
      mockPrompts: [
        "Why is death treated as censoring here, and when might that be too simple?",
        "How would I explain the curve to someone who has never seen survival analysis before?",
      ],
    },
  },
  {
    slug: "time-to-death-or-hospitalisation",
    trackSlug: "survival",
    title: "Time to Death or Hospitalisation",
    shortDescription:
      "Interpret a composite time-to-event outcome and decide how to communicate hazard ratios with follow-up time in mind.",
    researchContext: [
      "An ageing cohort study compares participants enrolled in a rehabilitation support programme with those receiving usual care after hospital discharge.",
      "The endpoint is time to first event of either death or unplanned readmission over 24 months. Some participants complete follow-up with no event.",
    ],
    datasetSummary: [
      { label: "Study design", value: "Comparative cohort after discharge" },
      { label: "Sample", value: "1,020 older adults" },
      {
        label: "Outcome",
        value: "Time to death or unplanned hospitalisation",
      },
      {
        label: "Follow-up",
        value: "Up to 24 months with censoring at study end or loss to follow-up",
      },
      {
        label: "Main exposure",
        value: "Rehabilitation support programme vs usual care",
      },
    ],
    researchQuestion:
      "How should the team analyse and explain time to the composite endpoint of death or hospitalisation?",
    estimatedMinutes: 11,
    difficulty: "Intermediate",
    learningObjectives: [
      "Understand why follow-up time matters for a composite endpoint.",
      "Know the roles of Kaplan-Meier summaries and Cox models.",
      "Interpret hazard ratios cautiously in plain English.",
    ],
    focusAreas: [
      "Composite endpoints",
      "Kaplan-Meier basics",
      "Cox basics",
      "Hazard ratio interpretation",
      "Follow-up time",
    ],
    survivalPlot: {
      title: "Event-free survival for death or readmission",
      description:
        "The curves display the probability of remaining free of the composite endpoint over 24 months.",
      xLabel: "Months since discharge",
      yLabel: "Probability of remaining free of death or readmission",
      series: [
        {
          id: "rehab",
          label: "Rehabilitation support",
          color: "#1f6d66",
          data: [
            { time: 0, survival: 1.0 },
            { time: 3, survival: 0.89 },
            { time: 6, survival: 0.83 },
            { time: 12, survival: 0.74 },
            { time: 18, survival: 0.68 },
            { time: 24, survival: 0.63 },
          ],
        },
        {
          id: "usual-care",
          label: "Usual care",
          color: "#c67d3c",
          data: [
            { time: 0, survival: 1.0 },
            { time: 3, survival: 0.84 },
            { time: 6, survival: 0.76 },
            { time: 12, survival: 0.65 },
            { time: 18, survival: 0.57 },
            { time: 24, survival: 0.51 },
          ],
        },
      ],
      notes: [
        "The rehabilitation curve remains above the usual-care curve throughout follow-up.",
        "The vertical distance between curves reflects different event-free experience over time.",
      ],
    },
    decisionSteps: [
      {
        id: "why-time-matters",
        type: "single-choice",
        title: "Why does follow-up time matter?",
        prompt:
          "Why is it not enough just to compare the percentage of participants with an event by 24 months?",
        hint:
          "Two participants can both have an event, but one may have it much earlier.",
        points: 4,
        teachingFocus:
          "Time-to-event methods capture both whether the event happened and when it happened.",
        options: [
          {
            id: "timing-and-censoring",
            label:
              "Because the timing of the event and the length of observed follow-up both matter",
            description:
              "Use the information in event times",
            rationale:
              "Correct. Survival analysis uses timing and handles censored follow-up.",
          },
          {
            id: "km-more-visual",
            label:
              "Because Kaplan-Meier curves simply look more impressive in presentations",
            description:
              "Choose the nicer graphic",
            rationale:
              "Visual appeal is not the reason to use a survival method.",
          },
          {
            id: "composite-no-binary",
            label:
              "Because composite endpoints can never be analysed as binary outcomes",
            description:
              "Binary summaries are always forbidden",
            rationale:
              "Binary summaries can exist, but they lose the timing information that matters here.",
          },
          {
            id: "cox-is-causal",
            label:
              "Because a Cox model automatically gives a causal treatment effect",
            description:
              "Method choice creates causality",
            rationale:
              "The Cox model does not by itself establish causality.",
          },
        ],
        correctOptionId: "timing-and-censoring",
      },
      {
        id: "cox-basics",
        type: "multiple-choice",
        title: "Choose the stronger Cox-model statements",
        prompt:
          "Which statements reflect good practice or correct interpretation for a basic Cox model?",
        hint:
          "Think about assumptions, confounding, and what the hazard ratio actually means.",
        points: 5,
        teachingFocus:
          "The Cox model is flexible, but it still relies on assumptions and careful interpretation.",
        options: [
          {
            id: "adjust-confounding",
            label: "Adjusting for baseline confounders may still be important",
            description:
              "Time-to-event methods do not remove confounding automatically",
            rationale:
              "Correct. A Cox model still needs thoughtful covariate adjustment when confounding is plausible.",
          },
          {
            id: "check-ph",
            label: "The proportional hazards assumption should be considered",
            description:
              "Hazard ratios may not be constant over time",
            rationale:
              "Correct. The Cox model assumes the hazard ratio structure is appropriate over follow-up.",
          },
          {
            id: "hr-not-probability",
            label:
              "A hazard ratio is not the same as a fixed probability ratio",
            description:
              "Stay on the hazard scale",
            rationale:
              "Correct. This is a key interpretation point.",
          },
          {
            id: "ignore-censoring",
            label:
              "Censoring can be ignored once the Cox model is fit",
            description:
              "The model takes care of everything automatically",
            rationale:
              "Incorrect. Censoring is part of the data structure that the model is built around.",
          },
          {
            id: "hr-proves-programme",
            label:
              "A hazard ratio below 1 proves the programme works for every participant",
            description:
              "Generalise too strongly from the estimate",
            rationale:
              "Incorrect. The estimate summarises average relative event rates under the model assumptions, not certainty for every person.",
          },
        ],
        correctOptionIds: [
          "adjust-confounding",
          "check-ph",
          "hr-not-probability",
        ],
      },
      {
        id: "analysis-sequence",
        type: "ordering",
        title: "Order the analysis sequence",
        prompt:
          "What is the strongest sequence for analysing this time-to-event endpoint?",
        hint:
          "Description usually comes before adjusted modelling.",
        points: 4,
        teachingFocus:
          "Start by understanding the endpoint and event-time pattern before jumping to adjusted hazard ratios.",
        items: [
          {
            id: "define-endpoint",
            label: "Define the event and follow-up window",
            description:
              "Be explicit about the composite outcome and censoring rules",
            rationale:
              "A clean endpoint definition is the foundation of the analysis.",
          },
          {
            id: "describe-km",
            label: "Plot and describe the Kaplan-Meier curves",
            description:
              "Visualise event-free survival over time",
            rationale:
              "The descriptive curve comes before the adjusted model.",
          },
          {
            id: "fit-cox",
            label: "Fit the Cox model with justified baseline covariates",
            description:
              "Estimate the adjusted hazard ratio",
            rationale:
              "Adjusted modelling follows the descriptive step.",
          },
          {
            id: "communicate",
            label: "Translate the results into plain-English follow-up language",
            description:
              "Explain what the hazard ratio and curves imply",
            rationale:
              "Interpretation and communication follow the analysis.",
          },
        ],
        correctOrder: [
          "define-endpoint",
          "describe-km",
          "fit-cox",
          "communicate",
        ],
      },
      {
        id: "interpret-final",
        type: "single-choice",
        title: "Interpret the adjusted hazard ratio",
        prompt:
          "The adjusted Cox model gives a hazard ratio of 0.78 for rehabilitation support versus usual care. Which interpretation is strongest?",
        hint:
          "A hazard ratio below 1 suggests a lower event rate over follow-up, not a guaranteed event reduction for each person.",
        points: 4,
        teachingFocus:
          "Plain-English hazard-ratio interpretation should keep the time dimension visible.",
        options: [
          {
            id: "lower-hazard",
            label:
              "Participants in rehabilitation had a lower rate of death or readmission during follow-up than those in usual care, assuming the model is appropriate",
            description:
              "Stay on the hazard scale and keep the assumptions visible",
            rationale:
              "Correct. This is the cleanest interpretation of a hazard ratio below 1.",
          },
          {
            id: "22-percent-lower-probability",
            label:
              "Rehabilitation reduced the probability of the composite event by exactly 22%",
            description:
              "Turn the hazard ratio into a fixed probability statement",
            rationale:
              "A hazard ratio of 0.78 is not the same as a 22% probability reduction.",
          },
          {
            id: "causal-programme-proof",
            label:
              "The programme definitely prevents death or readmission",
            description:
              "Make an absolute causal claim",
            rationale:
              "That goes beyond what an adjusted observational Cox model can prove on its own.",
          },
          {
            id: "same-as-odds-ratio",
            label:
              "The hazard ratio can be read exactly like an odds ratio",
            description:
              "Treat the measures as interchangeable",
            rationale:
              "Hazard ratios and odds ratios describe different quantities.",
          },
        ],
        correctOptionId: "lower-hazard",
      },
    ],
    finalSummary: {
      plainEnglish:
        "For outcomes such as death or readmission, time-to-event analysis matters because it preserves when events happened and makes proper use of censored follow-up. Kaplan-Meier curves describe the pattern, and Cox models summarise adjusted differences in event rates over time.",
      strongerAnalysisPath: [
        "Define the composite endpoint and censoring rules clearly.",
        "Describe event-free survival over time using Kaplan-Meier curves.",
        "Fit an adjusted Cox model with justified baseline covariates.",
        "Explain the hazard ratio as a relative event rate over follow-up, not as a fixed probability ratio.",
      ],
      keyTakeaways: [
        "Composite endpoints can still benefit from time-to-event methods when event timing matters.",
        "A hazard ratio below 1 suggests lower event rates over time, not guaranteed prevention for every participant.",
        "Follow-up time remains central even after the model has been fit.",
      ],
    },
    aiTutor: {
      summary:
        "The future AI Tutor will coach you through composite endpoints, censoring choices, and careful hazard-ratio language for clinical audiences.",
      futureCapabilities: [
        "Compare different plain-English summaries of the same Cox model.",
        "Prompt you to think about whether a composite endpoint is clinically coherent.",
        "Flag when you accidentally convert a hazard ratio into a probability claim.",
      ],
      mockPrompts: [
        "How do I explain a composite endpoint without confusing the audience?",
        "What is the difference between the Kaplan-Meier curve and the Cox model output here?",
      ],
    },
  },
];

