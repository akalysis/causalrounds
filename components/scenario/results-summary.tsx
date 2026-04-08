import { RefreshCcw } from "lucide-react";
import { ScoreBadge } from "@/components/scenario/score-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import type { Scenario, StepEvaluation } from "@/lib/scenarios/types";

interface ResultsSummaryProps {
  scenario: Scenario;
  evaluations: StepEvaluation[];
  score: number;
  maxScore: number;
  onRestart: () => void;
}

export function ResultsSummary({
  scenario,
  evaluations,
  score,
  maxScore,
  onRestart,
}: ResultsSummaryProps) {
  const misses = evaluations.flatMap((evaluation) => evaluation.misses);

  return (
    <div className="space-y-6">
      <Card className="border-border/70 bg-card/92 shadow-[0_14px_36px_rgba(15,23,42,0.06)]">
        <CardHeader className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                Scenario complete
              </p>
              <h2 className="font-heading text-4xl text-foreground">
                {scenario.title}
              </h2>
            </div>
            <ScoreBadge score={score} maxScore={maxScore} />
          </div>
          <p className="max-w-4xl text-base leading-8 text-muted-foreground">
            {scenario.finalSummary.plainEnglish}
          </p>
        </CardHeader>
        <CardContent className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4 rounded-[1.75rem] border border-border/70 bg-background/85 p-5">
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
              Stronger analysis path
            </p>
            {scenario.finalSummary.strongerAnalysisPath.map((item) => (
              <p key={item} className="text-sm leading-7 text-foreground">
                {item}
              </p>
            ))}
          </div>
          <div className="space-y-4 rounded-[1.75rem] border border-border/70 bg-background/85 p-5">
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
              Key takeaways
            </p>
            {scenario.finalSummary.keyTakeaways.map((item) => (
              <p key={item} className="text-sm leading-7 text-foreground">
                {item}
              </p>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card className="border-border/70 bg-card/92 shadow-none">
          <CardHeader>
            <h3 className="font-heading text-2xl text-foreground">
              Decisions made
            </h3>
          </CardHeader>
          <CardContent className="space-y-4">
            {evaluations.map((evaluation) => (
              <div
                key={evaluation.stepId}
                className="rounded-2xl border border-border/70 bg-background/85 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-medium text-foreground">{evaluation.stepId}</p>
                  <p className="text-sm text-muted-foreground">
                    {evaluation.scoreAwarded}/{evaluation.maxScore} points
                  </p>
                </div>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">
                  {evaluation.summary}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-border/70 bg-card/92 shadow-none">
          <CardHeader>
            <h3 className="font-heading text-2xl text-foreground">
              Where to revisit
            </h3>
          </CardHeader>
          <CardContent className="space-y-4">
            {misses.length > 0 ? (
              misses.map((miss) => (
                <p key={miss} className="text-sm leading-7 text-foreground">
                  {miss}
                </p>
              ))
            ) : (
              <p className="text-sm leading-7 text-muted-foreground">
                No major misses were recorded in this run. Review the stronger
                analysis path if you want a quick recap before moving on.
              </p>
            )}

            <div className="pt-2">
              <Button onClick={onRestart} variant="outline" size="lg" className="rounded-full">
                <RefreshCcw className="size-4" />
                Restart scenario
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

