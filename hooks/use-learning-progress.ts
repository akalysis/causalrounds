"use client";

import { useSyncExternalStore } from "react";
import {
  emptyLearningProgress,
  PROGRESS_EVENT_NAME,
  resetScenarioProgress,
  readProgress,
  saveScenarioProgress,
  type ScenarioProgressRecord,
} from "@/lib/progress-store";
import type { TrackSlug } from "@/lib/scenarios/types";

function subscribe(onStoreChange: () => void) {
  if (typeof window === "undefined") {
    return () => undefined;
  }

  const handleChange = () => onStoreChange();
  window.addEventListener("storage", handleChange);
  window.addEventListener(PROGRESS_EVENT_NAME, handleChange);

  return () => {
    window.removeEventListener("storage", handleChange);
    window.removeEventListener(PROGRESS_EVENT_NAME, handleChange);
  };
}

export function useLearningProgress() {
  const progress = useSyncExternalStore(subscribe, readProgress, () => emptyLearningProgress);

  function save(record: ScenarioProgressRecord) {
    saveScenarioProgress(record);
  }

  function reset(slug: string) {
    resetScenarioProgress(slug);
  }

  function getTrackSummary(trackSlug: TrackSlug) {
    const records = Object.values(progress.scenarios).filter(
      (record) => record.trackSlug === trackSlug
    );

    return {
      completed: records.filter((record) => record.status === "completed").length,
      inProgress: records.filter((record) => record.status === "in-progress").length,
      averageScore:
        records.length > 0
          ? Math.round(
              records.reduce((total, record) => total + record.score / record.maxScore, 0) /
                records.length *
                100
            )
          : 0,
    };
  }

  return {
    progress,
    save,
    reset,
    getScenarioProgress: (slug: string) => progress.scenarios[slug],
    getTrackSummary,
  };
}
