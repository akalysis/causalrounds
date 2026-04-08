import { binaryOutcomeScenarios } from "@/content/scenarios/binary-outcomes";
import { confoundingScenarios } from "@/content/scenarios/confounding";
import { survivalScenarios } from "@/content/scenarios/survival";
import { tracks } from "@/content/tracks";
import type { Scenario, Track, TrackSlug } from "@/lib/scenarios/types";

export const allTracks = tracks;

export const allScenarios: Scenario[] = [
  ...confoundingScenarios,
  ...binaryOutcomeScenarios,
  ...survivalScenarios,
];

export function getTrackBySlug(slug: string): Track | undefined {
  return allTracks.find((track) => track.slug === slug);
}

export function getScenarioBySlug(slug: string): Scenario | undefined {
  return allScenarios.find((scenario) => scenario.slug === slug);
}

export function getScenariosForTrack(trackSlug: TrackSlug): Scenario[] {
  return allScenarios.filter((scenario) => scenario.trackSlug === trackSlug);
}

export function getTrackForScenario(scenarioSlug: string): Track | undefined {
  const scenario = getScenarioBySlug(scenarioSlug);
  if (!scenario) {
    return undefined;
  }

  return getTrackBySlug(scenario.trackSlug);
}

export function getMaxScenarioScore(scenario: Scenario): number {
  return scenario.decisionSteps.reduce((total, step) => total + step.points, 0);
}

