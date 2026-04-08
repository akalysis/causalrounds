import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  GitBranch,
  LineChart,
  Target,
} from "lucide-react";
import { TracksGrid } from "@/components/tracks/tracks-grid";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const howItWorks = [
  {
    title: "Read a believable study brief",
    description:
      "Each scenario starts with a realistic health-research context, a dataset summary, and a research question that mirrors supervision or methods-teaching conversations.",
    icon: BookOpen,
  },
  {
    title: "Commit to analytic decisions",
    description:
      "You choose variables, models, and interpretations. The app responds immediately, so you can see how seemingly reasonable choices can still distort an analysis.",
    icon: Target,
  },
  {
    title: "Compare your path with a stronger one",
    description:
      "At the end of each scenario you see your score, the decisions you made, where your reasoning drifted, and a plain-English summary for a health-research audience.",
    icon: LineChart,
  },
];

const audienceCards = [
  "Master of Public Health students",
  "Postgraduate health researchers",
  "Clinical academics",
  "Supervisors running demos or methods teaching",
];

export default function HomePage() {
  return (
    <div className="space-y-20">
      <section className="relative overflow-hidden rounded-[2.5rem] border border-border/70 bg-[linear-gradient(135deg,rgba(255,255,255,0.9),rgba(228,241,238,0.8),rgba(252,244,233,0.9))] px-6 py-10 shadow-[0_24px_64px_rgba(15,23,42,0.08)] sm:px-8 sm:py-14 lg:px-12">
        <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-[radial-gradient(circle_at_center,rgba(32,93,98,0.12),transparent_60%)] lg:block" />
        <div className="relative grid gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:items-center">
          <div className="space-y-7">
            <span className="eyebrow">Interactive methods teaching</span>
            <div className="space-y-5">
              <h1 className="font-heading text-5xl leading-[0.95] text-foreground sm:text-6xl lg:text-7xl">
                Learn statistics for health research by making real analytical decisions
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
                CausalRounds is a simulation-based teaching platform for health
                research statistics. Instead of reading a glossary, you work
                through believable study scenarios, choose analysis paths, and
                see the consequences immediately.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-full px-6">
                <Link href="/tracks">
                  Start learning
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full px-6">
                <Link href="#how-it-works">How it works</Link>
              </Button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Card className="section-card border-white/60 bg-white/80">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-[#e7f4f1] text-[#1f5d62]">
                    <GitBranch className="size-6" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Track one</p>
                    <p className="font-semibold text-foreground">Causal thinking</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  Classify variables, choose adjustment sets, and avoid
                  overadjustment in observational health research.
                </p>
              </CardContent>
            </Card>

            <Card className="section-card border-white/60 bg-white/80">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-[#f8ebd9] text-[#9a6531]">
                    <LineChart className="size-6" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Track two</p>
                    <p className="font-semibold text-foreground">Binary outcomes</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  Practise logistic-regression reasoning, output interpretation,
                  and clear communication for clinicians and supervisors.
                </p>
              </CardContent>
            </Card>

            <Card className="section-card border-white/60 bg-white/80 sm:col-span-2">
              <CardContent className="grid gap-6 p-6 sm:grid-cols-[1fr_1fr_1fr]">
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                    Teaching tracks
                  </p>
                  <p className="mt-2 font-heading text-4xl text-foreground">3</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                    Seeded scenarios
                  </p>
                  <p className="mt-2 font-heading text-4xl text-foreground">6</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                    Progress tracking
                  </p>
                  <p className="mt-2 text-base leading-7 text-muted-foreground">
                    Stored locally in your browser for lightweight MVP use.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="space-y-8" id="tracks">
        <div className="space-y-3">
          <span className="eyebrow">Tracks</span>
          <h2 className="font-heading text-5xl text-foreground">
            Three teaching tracks, each built around decisions
          </h2>
          <p className="max-w-3xl text-base leading-8 text-muted-foreground">
            Each track combines an intro, realistic scenarios, immediate
            feedback, an end-of-scenario explanation, and locally stored
            progress so you can stop and resume without setting up a database.
          </p>
        </div>
        <TracksGrid />
      </section>

      <section id="how-it-works" className="space-y-8">
        <div className="space-y-3">
          <span className="eyebrow">How it works</span>
          <h2 className="font-heading text-5xl text-foreground">
            Designed for judgement, not passive reading
          </h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {howItWorks.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} className="section-card">
                <CardContent className="space-y-5 p-6">
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-foreground">
                    <Icon className="size-6" />
                  </div>
                  <div className="space-y-3">
                    <h3 className="font-heading text-3xl text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-7 text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <Card className="section-card">
          <CardContent className="space-y-5 p-6 sm:p-8">
            <span className="eyebrow">Who it is for</span>
            <h2 className="font-heading text-5xl text-foreground">
              Built for credible teaching in health research
            </h2>
            <p className="max-w-2xl text-base leading-8 text-muted-foreground">
              The tone, scenarios, and explanations are written for
              health-research settings rather than generic statistics examples.
            </p>
          </CardContent>
        </Card>

        <div className="grid gap-4 sm:grid-cols-2">
          {audienceCards.map((audience) => (
            <Card key={audience} className="section-card bg-card/80">
              <CardContent className="flex min-h-[140px] items-end p-6">
                <p className="font-medium leading-7 text-foreground">{audience}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="overflow-hidden rounded-[2.25rem] border border-border/70 bg-[linear-gradient(135deg,#1f5d62,#22485e)] px-6 py-10 text-white shadow-[0_24px_64px_rgba(15,23,42,0.1)] sm:px-8 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="space-y-4">
            <span className="inline-flex items-center rounded-full border border-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-white/80">
              Ready to start
            </span>
            <h2 className="font-heading text-5xl text-white">
              Start with the track that matches your next teaching need
            </h2>
            <p className="max-w-3xl text-base leading-8 text-white/80">
              Use CausalRounds for independent revision, supervisor-led demos,
              or programme teaching sessions where learners need to practise
              real statistical judgement.
            </p>
          </div>
          <Button asChild size="lg" variant="secondary" className="rounded-full px-6">
            <Link href="/tracks">
              Start learning
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
