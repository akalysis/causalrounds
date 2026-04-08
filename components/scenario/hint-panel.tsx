"use client";

import { CircleHelp } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface HintPanelProps {
  hint?: string;
}

export function HintPanel({ hint }: HintPanelProps) {
  if (!hint) {
    return null;
  }

  return (
    <Accordion type="single" collapsible className="w-full rounded-2xl border border-border/70 bg-background/80 px-4">
      <AccordionItem value="hint" className="border-none">
        <AccordionTrigger className="py-3 text-sm font-medium text-foreground hover:no-underline">
          <span className="inline-flex items-center gap-2">
            <CircleHelp className="size-4" />
            Optional hint
          </span>
        </AccordionTrigger>
        <AccordionContent className="pb-4 text-sm leading-7 text-muted-foreground">
          {hint}
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

