import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface ScoreBadgeProps {
  score: number;
  maxScore: number;
}

export function ScoreBadge({ score, maxScore }: ScoreBadgeProps) {
  const percent = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;
  const tone =
    percent >= 80
      ? "border-[#c8dbc3] bg-[#edf7ea] text-[#2c6034]"
      : percent >= 50
        ? "border-[#dacaa7] bg-[#f9efd9] text-[#7e5a1f]"
        : "border-[#e0c8c8] bg-[#fbefef] text-[#7c2d2d]";

  return (
    <Badge className={cn("rounded-full border px-3 py-1.5 text-sm", tone)}>
      Score {Math.round(score * 10) / 10}/{maxScore} ({percent}%)
    </Badge>
  );
}

