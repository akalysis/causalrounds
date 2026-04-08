import Link from "next/link";
import { ArrowRight, Clock3 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { getScenariosForTrack } from "@/lib/scenarios/catalog";
import { getTrackTheme } from "@/lib/scenarios/presentation";
import type { Track } from "@/lib/scenarios/types";
import { cn } from "@/lib/utils";

interface TrackCardProps {
  track: Track;
  completedCount?: number;
  inProgressCount?: number;
  averageScore?: number;
}

export function TrackCard({
  track,
  completedCount = 0,
  inProgressCount = 0,
  averageScore = 0,
}: TrackCardProps) {
  const theme = getTrackTheme(track.slug);
  const Icon = theme.icon;
  const scenarios = getScenariosForTrack(track.slug);

  return (
    <Card
      className={cn(
        "group relative overflow-hidden border-border/70 shadow-[0_16px_40px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_56px_rgba(15,23,42,0.1)]",
        `bg-gradient-to-br ${theme.glowClassName}`
      )}
    >
      <div className={cn("absolute inset-x-0 top-0 h-1.5", theme.stripeClassName)} />
      <CardHeader className="space-y-5 pt-7">
        <div className="flex items-start justify-between gap-4">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-white/80 text-foreground shadow-sm">
            <Icon className="size-6" />
          </div>
          <Badge className={cn("rounded-full border px-3 py-1", theme.chipClassName)}>
            {track.difficulty}
          </Badge>
        </div>
        <div className="space-y-2">
          <h3 className="font-heading text-3xl leading-tight text-foreground">
            {track.title}
          </h3>
          <p className="text-base leading-7 text-muted-foreground">
            {track.subtitle}
          </p>
        </div>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-white/70 px-3 py-1">
            <Clock3 className="size-4" />
            {track.estimatedMinutes} min
          </span>
          <span className="inline-flex items-center rounded-full border border-border/70 bg-white/70 px-3 py-1">
            {scenarios.length} scenarios
          </span>
        </div>

        <p className="text-sm leading-7 text-muted-foreground">{track.description}</p>

        <div className="space-y-3 rounded-2xl border border-border/70 bg-white/75 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
            What you will practise
          </p>
          <ul className="space-y-2 text-sm text-foreground">
            {track.learningObjectives.slice(0, 3).map((objective) => (
              <li key={objective} className="leading-6">
                {objective}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-3 rounded-2xl border border-border/70 bg-background/90 p-4 sm:grid-cols-3">
          <div>
                <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                  Completed
                </p>
                <p className="mt-1 text-2xl font-semibold text-foreground">
                  {completedCount}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                  In progress
                </p>
                <p className="mt-1 text-2xl font-semibold text-foreground">
                  {inProgressCount}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                  Average score
                </p>
                <p className="mt-1 text-2xl font-semibold text-foreground">
                  {averageScore}%
                </p>
              </div>
            </div>
      </CardContent>
      <CardFooter className="pt-0">
        <Link
          href={`/tracks/${track.slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-transform group-hover:translate-x-1"
        >
          Explore track
          <ArrowRight className="size-4" />
        </Link>
      </CardFooter>
    </Card>
  );
}
