import type { RegressionOutputRow } from "@/lib/scenarios/types";

interface OutputTableProps {
  rows: RegressionOutputRow[];
}

export function OutputTable({ rows }: OutputTableProps) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border/70 bg-background/90">
      <table className="min-w-full border-separate border-spacing-0 text-left text-sm">
        <thead className="bg-secondary/70 text-muted-foreground">
          <tr>
            <th className="px-4 py-3 font-medium">Predictor</th>
            <th className="px-4 py-3 font-medium">Coefficient</th>
            <th className="px-4 py-3 font-medium">Odds ratio</th>
            <th className="px-4 py-3 font-medium">95% CI</th>
            <th className="px-4 py-3 font-medium">Interpretation</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.predictor} className="border-t border-border/70">
              <td className="px-4 py-4 font-medium text-foreground">{row.predictor}</td>
              <td className="px-4 py-4 text-muted-foreground">{row.coefficient}</td>
              <td className="px-4 py-4 text-muted-foreground">{row.oddsRatio}</td>
              <td className="px-4 py-4 text-muted-foreground">{row.confidenceInterval}</td>
              <td className="px-4 py-4 leading-7 text-muted-foreground">
                {row.interpretation}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

