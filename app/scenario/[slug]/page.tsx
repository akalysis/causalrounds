import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ScenarioEngine } from "@/components/scenario/scenario-engine";
import {
  allScenarios,
  getScenarioBySlug,
  getTrackBySlug,
} from "@/lib/scenarios/catalog";

interface ScenarioPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return allScenarios.map((scenario) => ({ slug: scenario.slug }));
}

export async function generateMetadata({
  params,
}: ScenarioPageProps): Promise<Metadata> {
  const { slug } = await params;
  const scenario = getScenarioBySlug(slug);

  if (!scenario) {
    return {
      title: "Scenario not found",
    };
  }

  return {
    title: scenario.title,
    description: scenario.shortDescription,
  };
}

export default async function ScenarioPage({ params }: ScenarioPageProps) {
  const { slug } = await params;
  const scenario = getScenarioBySlug(slug);

  if (!scenario) {
    notFound();
  }

  const track = getTrackBySlug(scenario.trackSlug);

  if (!track) {
    notFound();
  }

  return <ScenarioEngine scenario={scenario} track={track} />;
}

