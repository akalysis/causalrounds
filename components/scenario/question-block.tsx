import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { HintPanel } from "@/components/scenario/hint-panel";

interface QuestionBlockProps {
  stepNumber: number;
  totalSteps: number;
  title: string;
  prompt: string;
  points: number;
  hint?: string;
  children: React.ReactNode;
}

export function QuestionBlock({
  stepNumber,
  totalSteps,
  title,
  prompt,
  points,
  hint,
  children,
}: QuestionBlockProps) {
  return (
    <Card className="border-border/70 bg-card/90 shadow-[0_12px_30px_rgba(15,23,42,0.05)]">
      <CardHeader className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
            Step {stepNumber} of {totalSteps}
          </p>
          <p className="rounded-full border border-border/70 bg-secondary px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            {points > 0 ? `${points} points` : "Teaching note"}
          </p>
        </div>
        <div className="space-y-3">
          <h2 className="font-heading text-3xl text-foreground">{title}</h2>
          <p className="max-w-3xl text-base leading-8 text-muted-foreground">
            {prompt}
          </p>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {hint ? <HintPanel hint={hint} /> : null}
        {children}
      </CardContent>
    </Card>
  );
}

