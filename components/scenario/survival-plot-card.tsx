"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import type { SurvivalPlot } from "@/lib/scenarios/types";

interface SurvivalPlotCardProps {
  plot: SurvivalPlot;
}

export function SurvivalPlotCard({ plot }: SurvivalPlotCardProps) {
  const mergedRows = plot.series[0]?.data.map((point, index) => {
    const row: Record<string, number> = { time: point.time };

    for (const series of plot.series) {
      row[series.id] = series.data[index]?.survival ?? 0;
    }

    return row;
  });

  return (
    <Card className="border-border/70 bg-card/92 shadow-none">
      <CardHeader className="space-y-3">
        <Badge variant="outline" className="w-fit rounded-full px-3 py-1">
          Survival plot
        </Badge>
        <div>
          <h3 className="font-heading text-2xl text-foreground">{plot.title}</h3>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">
            {plot.description}
          </p>
        </div>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="overflow-x-auto rounded-2xl border border-border/70 bg-background/90 p-4">
          <LineChart width={560} height={240} data={mergedRows}>
            <CartesianGrid strokeDasharray="3 3" stroke="#d7e0dd" />
            <XAxis dataKey="time" tickLine={false} axisLine={false} />
            <YAxis
              domain={[0.45, 1]}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${Math.round(value * 100)}%`}
            />
            <Tooltip
              formatter={(value) =>
                typeof value === "number" ? `${Math.round(value * 100)}%` : value
              }
              labelFormatter={(value) => `${value} months`}
            />
            {plot.series.map((series) => (
              <Line
                key={series.id}
                type="stepAfter"
                dataKey={series.id}
                stroke={series.color}
                strokeWidth={3}
                dot={false}
              />
            ))}
          </LineChart>
        </div>

        <div className="flex flex-wrap gap-3">
          {plot.series.map((series) => (
            <div
              key={series.id}
              className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background px-3 py-1.5 text-sm text-muted-foreground"
            >
              <span
                className="size-2.5 rounded-full"
                style={{ backgroundColor: series.color }}
              />
              {series.label}
            </div>
          ))}
        </div>

        <div className="space-y-2">
          {plot.notes.map((note) => (
            <p key={note} className="text-sm leading-7 text-muted-foreground">
              {note}
            </p>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
