import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TrackDetail } from "@/components/tracks/track-detail";
import {
  allTracks,
  getScenariosForTrack,
  getTrackBySlug,
} from "@/lib/scenarios/catalog";

interface TrackPageProps {
  params: Promise<{ trackSlug: string }>;
}

export function generateStaticParams() {
  return allTracks.map((track) => ({ trackSlug: track.slug }));
}

export async function generateMetadata({
  params,
}: TrackPageProps): Promise<Metadata> {
  const { trackSlug } = await params;
  const track = getTrackBySlug(trackSlug);

  if (!track) {
    return {
      title: "Track not found",
    };
  }

  return {
    title: track.title,
    description: track.description,
  };
}

export default async function TrackPage({ params }: TrackPageProps) {
  const { trackSlug } = await params;
  const track = getTrackBySlug(trackSlug);

  if (!track) {
    notFound();
  }

  const scenarios = getScenariosForTrack(track.slug);

  return <TrackDetail track={track} scenarios={scenarios} />;
}

