"use client";

import { TrackCard } from "@/components/tracks/track-card";
import { useLearningProgress } from "@/hooks/use-learning-progress";
import { allTracks } from "@/lib/scenarios/catalog";

export function TracksGrid() {
  const { getTrackSummary } = useLearningProgress();

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {allTracks.map((track) => {
        const summary = getTrackSummary(track.slug);

        return (
          <TrackCard
            key={track.slug}
            track={track}
            completedCount={summary.completed}
            inProgressCount={summary.inProgress}
            averageScore={summary.averageScore}
          />
        );
      })}
    </div>
  );
}
