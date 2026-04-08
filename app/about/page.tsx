import type { Metadata } from "next";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why CausalRounds exists, who it is for, and how the MVP is structured for future extension.",
};

const principles = [
  {
    title: "Teach judgement, not just terminology",
    description:
      "CausalRounds is built around the moment where a learner must decide how to analyse a health-research problem. That is where statistical understanding becomes visible.",
  },
  {
    title: "Keep the educational copy in plain English",
    description:
      "Technical terms are used when they matter, but every scenario is written so a health-research learner can understand why the statistical choice matters.",
  },
  {
    title: "Stay practical for real teaching settings",
    description:
      "The MVP uses local scenario data, local browser persistence, and a modular Next.js structure so it is easy to run, demo, and extend.",
  },
];

const futureDirections = [
  "Authenticated user accounts and cross-device progress tracking.",
  "Scenario authoring tools and richer content editing workflows.",
  "AI-assisted tutoring with contextual question answering and adaptive hints.",
  "Deeper analytics on learner choices and teaching outcomes.",
];

export default function AboutPage() {
  return (
    <div className="space-y-10">
      <section className="section-card bg-[linear-gradient(135deg,rgba(255,255,255,0.92),rgba(235,243,247,0.86),rgba(245,240,231,0.9))] px-6 py-10 sm:px-8 lg:px-10">
        <div className="space-y-4">
          <span className="eyebrow">About</span>
          <h1 className="font-heading text-5xl text-foreground sm:text-6xl">
            Why CausalRounds exists
          </h1>
          <p className="max-w-3xl text-base leading-8 text-muted-foreground">
            Many statistics resources explain concepts passively. CausalRounds
            is designed to make the learner choose a study-design or modelling
            path, receive feedback immediately, and understand how that choice
            affects the analysis in a believable health-research setting.
          </p>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {principles.map((principle) => (
          <Card key={principle.title} className="section-card">
            <CardContent className="space-y-4 p-6">
              <h2 className="font-heading text-3xl text-foreground">
                {principle.title}
              </h2>
              <p className="text-sm leading-7 text-muted-foreground">
                {principle.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <Card className="section-card">
          <CardContent className="space-y-4 p-6">
            <h2 className="font-heading text-4xl text-foreground">
              MVP architecture
            </h2>
            <p className="text-sm leading-7 text-muted-foreground">
              The app uses Next.js App Router, TypeScript, Tailwind CSS, and a
              shadcn/ui-based component layer. Scenarios are defined in typed
              local modules, progress is stored in browser storage, and the
              scenario engine is written so persistence can later be swapped to a
              hosted database cleanly.
            </p>
          </CardContent>
        </Card>

        <Card className="section-card">
          <CardContent className="space-y-4 p-6">
            <h2 className="font-heading text-4xl text-foreground">
              Future directions
            </h2>
            {futureDirections.map((item) => (
              <p key={item} className="text-sm leading-7 text-muted-foreground">
                {item}
              </p>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

