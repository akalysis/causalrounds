import { Bot } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import type { AiTutorPreview } from "@/lib/scenarios/types";

interface AiTutorPanelProps {
  tutor: AiTutorPreview;
  contextualHint?: string;
}

export function AiTutorPanel({ tutor, contextualHint }: AiTutorPanelProps) {
  return (
    <Card className="border-border/70 bg-card/92 shadow-none">
      <CardHeader className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-2xl bg-secondary text-foreground">
              <Bot className="size-5" />
            </div>
            <div>
              <h3 className="font-heading text-2xl text-foreground">AI Tutor</h3>
              <p className="text-sm text-muted-foreground">Planned extension point</p>
            </div>
          </div>
          <Badge variant="outline" className="rounded-full px-3 py-1">
            Preview
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-5">
        <p className="text-sm leading-7 text-muted-foreground">{tutor.summary}</p>

        {contextualHint ? (
          <div className="rounded-2xl border border-dashed border-border bg-secondary/50 p-4">
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
              Current mocked hint
            </p>
            <p className="mt-2 text-sm leading-7 text-foreground">{contextualHint}</p>
          </div>
        ) : null}

        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
            What it will do later
          </p>
          {tutor.futureCapabilities.map((item) => (
            <p key={item} className="text-sm leading-7 text-foreground">
              {item}
            </p>
          ))}
        </div>

        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
            Example future prompts
          </p>
          {tutor.mockPrompts.map((prompt) => (
            <p key={prompt} className="rounded-2xl border border-border/70 bg-background/85 p-3 text-sm leading-7 text-foreground">
              {prompt}
            </p>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

