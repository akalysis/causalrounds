import { AlertTriangle, CheckCircle2, Info } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import type { StepEvaluation } from "@/lib/scenarios/types";

interface DecisionFeedbackProps {
  evaluation: StepEvaluation;
}

export function DecisionFeedback({ evaluation }: DecisionFeedbackProps) {
  const tone =
    evaluation.level === "correct"
      ? {
          icon: CheckCircle2,
          title: "Strong decision",
          className: "border-[#c6ddc4] bg-[#edf8eb]",
        }
      : evaluation.level === "partial"
        ? {
            icon: AlertTriangle,
            title: "Partly there",
            className: "border-[#dcc7a5] bg-[#fbf0dc]",
          }
        : evaluation.level === "info"
          ? {
              icon: Info,
              title: "Teaching note",
              className: "border-[#c7d6e4] bg-[#eef5fb]",
            }
          : {
              icon: AlertTriangle,
              title: "Needs revision",
              className: "border-[#e4c8c8] bg-[#fbefef]",
            };
  const Icon = tone.icon;

  return (
    <Card className={tone.className}>
      <CardHeader className="space-y-2 pb-3">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-full bg-white/80">
            <Icon className="size-5" />
          </div>
          <div>
            <p className="font-semibold text-foreground">{tone.title}</p>
            <p className="text-sm text-muted-foreground">
              {evaluation.scoreAwarded}/{evaluation.maxScore} points
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm leading-7 text-foreground">{evaluation.summary}</p>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl bg-white/70 p-4">
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
              Your answer
            </p>
            <p className="mt-2 text-sm leading-7 text-foreground">
              {evaluation.learnerAnswerLabel}
            </p>
          </div>
          <div className="rounded-2xl bg-white/70 p-4">
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
              Stronger answer
            </p>
            <p className="mt-2 text-sm leading-7 text-foreground">
              {evaluation.correctAnswerLabel}
            </p>
          </div>
        </div>

        {evaluation.strengths.length > 0 ? (
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
              What was strong
            </p>
            {evaluation.strengths.map((strength) => (
              <p key={strength} className="text-sm leading-7 text-foreground">
                {strength}
              </p>
            ))}
          </div>
        ) : null}

        {evaluation.misses.length > 0 ? (
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
              What to revisit
            </p>
            {evaluation.misses.map((miss) => (
              <p key={miss} className="text-sm leading-7 text-foreground">
                {miss}
              </p>
            ))}
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}

