import {
  Activity,
  BarChart3,
  GitBranch,
  type LucideIcon,
} from "lucide-react";
import type { TrackSlug } from "@/lib/scenarios/types";

interface TrackTheme {
  icon: LucideIcon;
  chipClassName: string;
  glowClassName: string;
  stripeClassName: string;
}

export const trackThemes: Record<TrackSlug, TrackTheme> = {
  confounding: {
    icon: GitBranch,
    chipClassName:
      "border-[#b9d9d3] bg-[#e7f4f1] text-[#1f5d62]",
    glowClassName:
      "from-[#fefefe] via-[#f6fbfa] to-[#e3f0ee]",
    stripeClassName: "bg-[#1f5d62]",
  },
  "binary-outcomes": {
    icon: BarChart3,
    chipClassName:
      "border-[#d9ccb4] bg-[#f6ecda] text-[#7a5129]",
    glowClassName:
      "from-[#fffefb] via-[#fcf6ee] to-[#f4e6d4]",
    stripeClassName: "bg-[#9a6531]",
  },
  survival: {
    icon: Activity,
    chipClassName:
      "border-[#b9cfe1] bg-[#ebf4fb] text-[#214f7f]",
    glowClassName:
      "from-[#ffffff] via-[#f4f8fc] to-[#e6eef8]",
    stripeClassName: "bg-[#21537d]",
  },
};

export function getTrackTheme(trackSlug: TrackSlug) {
  return trackThemes[trackSlug];
}

