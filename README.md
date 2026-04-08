# CausalRounds

Learn statistics for health research by making real analytical decisions.

CausalRounds is an interactive teaching platform for health-research statistics. Instead of presenting methods as a passive glossary, the app places learners inside believable research scenarios and asks them to choose study-design, modelling, adjustment, and interpretation decisions. Each choice produces immediate feedback, a score update, and an end-of-scenario explanation in plain English.

The MVP is aimed at:

- Master of Public Health students
- Postgraduate health researchers
- Clinical academics
- Epidemiology and statistics learners
- Supervisors who want a credible teaching or demo tool

## Why this app exists

Many teaching resources explain statistical terms in isolation. Health researchers usually struggle somewhere else: deciding what to do when a real dataset, a real question, and a messy set of candidate variables sit in front of them.

CausalRounds is designed to teach that judgement.

The MVP covers three teaching tracks:

1. Confounding and causal thinking
2. Binary outcome modelling
3. Survival analysis

Each track includes an intro, seeded scenarios, interactive decision steps, immediate feedback, progress scoring, and a final explanation page.

## Tech stack

- Next.js 16 with the App Router
- TypeScript
- React 19
- Tailwind CSS v4
- shadcn/ui-style component setup
- Recharts for survival-style educational plots
- Local typed content modules for all scenario data
- Browser `localStorage` for MVP progress persistence

## What is included

- Polished landing page at `/`
- Track overview page at `/tracks`
- Dedicated track routes:
  - `/tracks/confounding`
  - `/tracks/binary-outcomes`
  - `/tracks/survival`
- Scenario routes at `/scenario/[slug]`
- About page at `/about`
- Reusable scenario engine for:
  - single-choice questions
  - multiple-choice questions
  - ordered decisions
  - information panels
  - variable classification
- AI Tutor placeholder panel ready for future LLM integration
- Seeded local scenarios with typed models and scoring logic
- Local browser progress tracking

## Local setup

### Prerequisites

- Node.js 20+ recommended
- npm 10+ recommended

### Install dependencies

```bash
npm install
```

### Start local development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build locally

```bash
npm run build
npm run start
```

### Lint the project

```bash
npm run lint
```

## Scripts

- `npm run dev` starts the local Next.js development server
- `npm run build` creates the production build
- `npm run start` serves the production build locally
- `npm run lint` runs ESLint across the app

## Folder structure

```text
app/
  about/
  scenario/[slug]/
  tracks/
  layout.tsx
  page.tsx

components/
  layout/
  scenario/
  tracks/
  ui/

content/
  scenarios/
  tracks.ts

hooks/
  use-learning-progress.ts

lib/
  progress-store.ts
  scoring.ts
  scenarios/
```

### Key directories

- `app/` contains routes and page-level composition
- `components/layout/` contains the navbar and footer
- `components/tracks/` contains track cards and track detail views
- `components/scenario/` contains the scenario engine and scenario-specific UI
- `content/scenarios/` contains seeded scenario definitions
- `content/tracks.ts` contains track metadata
- `lib/scoring.ts` contains evaluation logic
- `lib/progress-store.ts` contains browser persistence helpers

## How scenarios are defined

Scenarios are stored as typed TypeScript modules rather than database records for this MVP.

Each scenario includes:

- title and short description
- research context
- dataset summary
- research question
- learning objectives
- decision steps
- final summary
- optional regression output
- optional survival plot
- AI Tutor placeholder content

Decision steps support multiple formats through a shared type system in [`lib/scenarios/types.ts`](./lib/scenarios/types.ts).

Example structure:

```ts
{
  slug: "physical-activity-frailty",
  trackSlug: "confounding",
  title: "Physical Activity and Frailty",
  decisionSteps: [
    {
      type: "variable-classification",
      title: "Classify the candidate variables",
      points: 6,
      // ...
    },
    {
      type: "single-choice",
      title: "Choose the adjustment set",
      points: 4,
      // ...
    }
  ],
  finalSummary: {
    plainEnglish: "...",
    strongerAnalysisPath: ["...", "..."],
    keyTakeaways: ["...", "..."]
  }
}
```

That setup keeps the content layer separate from the UI layer, which makes it straightforward to move later to Postgres, a CMS, or an authoring workflow.

## Progress and persistence

The MVP does not require a database.

Scenario progress is stored locally in the browser using `localStorage`, including:

- current step
- completed decisions
- evaluation feedback
- score
- completion status

The persistence layer is intentionally isolated so it can later be replaced with a hosted persistence solution without rewriting the scenario engine.

## Vercel deployment

This repo is structured for Git-based deployment on Vercel.

Vercel can deploy a connected Git repository directly, and pushes or branches can trigger automatic deployments and preview environments. This project is set up to work cleanly with that workflow.

### Deploy from GitHub to Vercel

1. Create a new GitHub repository.
2. Push this codebase to the repository.
3. In Vercel, choose **Add New Project**.
4. Import the GitHub repository.
5. Let Vercel detect the framework as **Next.js**.
6. Keep the default build command and output settings unless you later introduce custom infrastructure.
7. Deploy.

### What happens after that

- pushes to the production branch can trigger production deployments
- feature branches can trigger preview deployments
- pull requests can be reviewed against preview URLs before merge

For this MVP, no database or environment variables are required.

## Git workflow

The repository is initialized with Git and intended to be pushed to GitHub.

Suggested branch strategy:

- `main` for stable, deployable code
- `feat/*` for product or UI work
- `content/*` for new teaching scenarios or copy revisions
- `infra/*` for deployment, tooling, or build-system changes

This keeps Vercel preview deployments easy to reason about because each branch has a clear purpose.

## AI integration notes

The current AI Tutor is a placeholder panel only. It is intentionally separated from the scenario engine so a future LLM integration can be added cleanly.

The likely future integration path is:

1. Replace mocked tutor content with a server action or route handler
2. Pass current scenario state and decision history into a tutor prompt
3. Stream contextual hints or explanations back into the existing AI Tutor panel
4. Persist tutor conversations separately from learner scoring

The current architecture already isolates:

- scenario content
- learner progress
- scoring
- tutor presentation

That separation should make future AI work much less disruptive.

## Roadmap

Near-term version 2 improvements:

1. Add authenticated user accounts with cross-device progress sync
2. Add more scenarios per track and richer branching logic
3. Add scenario authoring utilities or a lightweight content-management workflow
4. Add instructor analytics and learner dashboards
5. Add a live AI Tutor backed by an LLM API with guardrailed hints

## Running and shipping this repo

### Push to GitHub

```bash
git remote add origin git@github.com:<your-user>/<your-repo>.git
git branch -M main
git push -u origin main
```

### Connect to Vercel

1. Sign in to Vercel.
2. Import the GitHub repository.
3. Confirm the project settings.
4. Deploy.
5. Use future branches for preview deployments and `main` for production-ready releases.

## Current MVP status

- production build passes
- lint passes
- all required routes exist
- all three tracks are seeded
- six scenarios are included
- the repo is ready for GitHub and Vercel
