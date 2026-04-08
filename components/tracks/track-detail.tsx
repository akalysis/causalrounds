"use client";

import { ScenarioCard } from "@/components/scenario/scenario-card";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLearningProgress } from "@/hooks/use-learning-progress";
import { getTrackTheme } from "@/lib/scenarios/presentation";
import type { Scenario, Track } from "@/lib/scenarios/types";
import { cn } from "@/lib/utils";

interface TrackDetailProps {
  track: Track;
  scenarios: Scenario[];
}

export function TrackDetail({ track, scenarios }: TrackDetailProps) {
  const { progress, getTrackSummary } = useLearningProgress();
  const theme = getTrackTheme(track.slug);
  const Icon = theme.icon;
  const summary = getTrackSummary(track.slug);

  return (
    <div className="space-y-10">
      <section
        className={cn(
          "overflow-hidden rounded-[2rem] border border-border/70 bg-gradient-to-br p-8 shadow-[0_18px_48px_rgba(15,23,42,0.08)] lg:p-10",
          theme.glowClassName
        )}
      >
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <div className="space-y-5">
            <Badge className={cn("rounded-full border px-3 py-1", theme.chipClassName)}>
              Learning track
            </Badge>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex size-14 items-center justify-center rounded-2xl bg-white/80 text-foreground shadow-sm">
                  <Icon className="size-7" />
                </div>
                <div>
                  <h1 className="font-heading text-4xl leading-tight text-foreground sm:text-5xl">
                    {track.title}
                  </h1>
                  <p className="mt-2 max-w-3xl text-base leading-8 text-muted-foreground">
                    {track.subtitle}
                  </p>
                </div>
              </div>
              <p className="max-w-3xl text-base leading-8 text-foreground/90">
                {track.description}
              </p>
            </div>
          </div>

          <Card className="border-border/70 bg-white/82 shadow-none">
            <CardContent className="grid gap-5 p-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                    Estimated time
                  </p>
                  <p className="mt-1 text-2xl font-semibold text-foreground">
                    {track.estimatedMinutes} min
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                    Difficulty
                  </p>
                  <p className="mt-1 text-2xl font-semibold text-foreground">
                    {track.difficulty}
                  </p>
                </div>
              </div>
              <Separator />
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                    Completed
                  </p>
                  <p className="mt-1 text-xl font-semibold text-foreground">
                    {summary.completed}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                    In progress
                  </p>
                  <p className="mt-1 text-xl font-semibold text-foreground">
                    {summary.inProgress}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                    Average score
                  </p>
                  <p className="mt-1 text-xl font-semibold text-foreground">
                    {summary.averageScore}%
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Tabs defaultValue="scenarios" className="space-y-6">
        <TabsList className="w-full justify-start overflow-x-auto rounded-full border border-border/70 bg-card p-1">
          <TabsTrigger value="scenarios" className="rounded-full px-5">
            Scenarios
          </TabsTrigger>
          <TabsTrigger value="objectives" className="rounded-full px-5">
            Learning objectives
          </TabsTrigger>
          <TabsTrigger value="teaching-note" className="rounded-full px-5">
            Teaching note
          </TabsTrigger>
        </TabsList>

        <TabsContent value="scenarios" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {scenarios.map((scenario) => {
              const scenarioProgress = progress.scenarios[scenario.slug];
              const scorePercentage =
                scenarioProgress?.maxScore && scenarioProgress.maxScore > 0
                  ? Math.round((scenarioProgress.score / scenarioProgress.maxScore) * 100)
                  : undefined;

              return (
                <ScenarioCard
                  key={scenario.slug}
                  scenario={scenario}
                  status={
                    scenarioProgress?.status === "completed"
                      ? "completed"
                      : scenarioProgress?.status === "in-progress"
                        ? "in-progress"
                        : "new"
                  }
                  score={scorePercentage}
                />
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="objectives">
          <Card className="border-border/70 bg-card/90 shadow-none">
            <CardContent className="grid gap-4 p-6">
              {track.learningObjectives.map((objective) => (
                <p key={objective} className="text-base leading-7 text-foreground">
                  {objective}
                </p>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="teaching-note">
          <Card className="border-border/70 bg-card/90 shadow-none">
            <CardContent className="space-y-4 p-6">
              <p className="font-heading text-2xl text-foreground">
                Why this track exists
              </p>
              <p className="text-base leading-8 text-muted-foreground">
                {track.teachingPromise}
              </p>
              <p className="text-base leading-8 text-muted-foreground">
                Each scenario is designed to make you commit to an analysis path,
                receive immediate feedback, and compare your reasoning with a
                stronger alternative. The goal is to build judgement, not to
                memorise isolated formulas.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
