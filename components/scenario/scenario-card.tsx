import Link from "next/link";
import { ArrowRight, Clock3, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import type { Scenario } from "@/lib/scenarios/types";
import { cn } from "@/lib/utils";

interface ScenarioCardProps {
  scenario: Scenario;
  status?: "new" | "in-progress" | "completed";
  score?: number;
}

export function ScenarioCard({
  scenario,
  status = "new",
  score,
}: ScenarioCardProps) {
  const statusStyles =
    status === "completed"
      ? "border-[#c8dbc3] bg-[#edf7ea] text-[#2c6034]"
      : status === "in-progress"
        ? "border-[#d8cba9] bg-[#f9f0dd] text-[#7b5928]"
        : "border-border bg-secondary text-muted-foreground";

  return (
    <Card className="h-full border-border/70 bg-card/92 shadow-[0_12px_32px_rgba(15,23,42,0.05)]">
      <CardHeader className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Badge variant="outline" className={cn("rounded-full px-3 py-1", statusStyles)}>
            {status === "new"
              ? "New scenario"
              : status === "in-progress"
                ? "Resume scenario"
                : "Completed"}
          </Badge>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <Clock3 className="size-4" />
              {scenario.estimatedMinutes} min
            </span>
            <span>{scenario.difficulty}</span>
          </div>
        </div>
        <div>
          <h3 className="font-heading text-2xl text-foreground">{scenario.title}</h3>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">
            {scenario.shortDescription}
          </p>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {scenario.focusAreas.map((focusArea) => (
            <span
              key={focusArea}
              className="rounded-full border border-border/70 bg-background px-3 py-1 text-xs text-muted-foreground"
            >
              {focusArea}
            </span>
          ))}
        </div>
        {typeof score === "number" ? (
          <p className="text-sm text-foreground">
            Latest stored score: <span className="font-semibold">{score}%</span>
          </p>
        ) : null}
      </CardContent>
      <CardFooter className="pt-0">
        <Link
          href={`/scenario/${scenario.slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-transform hover:translate-x-1"
        >
          {status === "new" ? <Play className="size-4" /> : <ArrowRight className="size-4" />}
          {status === "new" ? "Launch scenario" : status === "in-progress" ? "Resume scenario" : "Review results"}
        </Link>
      </CardFooter>
    </Card>
  );
}

