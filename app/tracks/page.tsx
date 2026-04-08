import type { Metadata } from "next";
import { TracksGrid } from "@/components/tracks/tracks-grid";

export const metadata: Metadata = {
  title: "Tracks",
  description:
    "Browse the CausalRounds teaching tracks for confounding, binary outcome modelling, and survival analysis.",
};

export default function TracksPage() {
  return (
    <div className="space-y-10">
      <section className="section-card bg-[linear-gradient(135deg,rgba(255,255,255,0.92),rgba(236,242,239,0.85),rgba(250,245,237,0.92))] px-6 py-10 sm:px-8 lg:px-10">
        <div className="space-y-4">
          <span className="eyebrow">All tracks</span>
          <h1 className="font-heading text-5xl text-foreground sm:text-6xl">
            Teaching tracks built for statistics-in-context
          </h1>
          <p className="max-w-3xl text-base leading-8 text-muted-foreground">
            Each track introduces a methods theme, then reinforces it with
            scenario-based decisions, immediate feedback, and a closing summary
            that translates the lesson back into plain-English health research.
          </p>
        </div>
      </section>

      <TracksGrid />
    </div>
  );
}
