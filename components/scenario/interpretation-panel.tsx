"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { RegressionOutput } from "@/lib/scenarios/types";
import { OutputTable } from "@/components/scenario/output-table";

interface InterpretationPanelProps {
  output: RegressionOutput;
}

export function InterpretationPanel({ output }: InterpretationPanelProps) {
  return (
    <Card className="border-border/70 bg-card/92 shadow-none">
      <CardHeader className="space-y-3">
        <Badge variant="outline" className="w-fit rounded-full px-3 py-1">
          Output interpretation
        </Badge>
        <div>
          <h3 className="font-heading text-2xl text-foreground">{output.title}</h3>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">
            {output.description}
          </p>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="model-output" className="space-y-5">
          <TabsList className="w-full justify-start overflow-x-auto rounded-full border border-border/70 bg-secondary/70 p-1">
            <TabsTrigger value="model-output" className="rounded-full px-4">
              Model output
            </TabsTrigger>
            <TabsTrigger value="predicted-probabilities" className="rounded-full px-4">
              Predicted probabilities
            </TabsTrigger>
          </TabsList>

          <TabsContent value="model-output">
            <OutputTable rows={output.rows} />
          </TabsContent>

          <TabsContent value="predicted-probabilities">
            <div className="space-y-4">
              {output.predictedProfiles.map((profile) => (
                <div
                  key={profile.label}
                  className="rounded-2xl border border-border/70 bg-background/85 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="font-medium text-foreground">{profile.label}</p>
                    <p className="rounded-full bg-secondary px-3 py-1 text-sm font-semibold text-foreground">
                      {Math.round(profile.probability * 100)}%
                    </p>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {profile.explanation}
                  </p>
                </div>
              ))}
              <div className="rounded-2xl border border-dashed border-border bg-secondary/40 p-4">
                <p className="text-sm leading-7 text-foreground">
                  {output.communicationNote}
                </p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

