"use client";

import type {
  VariableClassificationStep,
  VariableRole,
} from "@/lib/scenarios/types";

interface VariableClassifierProps {
  step: VariableClassificationStep;
  assignments: Record<string, VariableRole>;
  onChange: (assignments: Record<string, VariableRole>) => void;
}

const roleLabels: Record<VariableRole, string> = {
  exposure: "Exposure",
  outcome: "Outcome",
  confounder: "Confounder",
  mediator: "Mediator",
  collider: "Collider",
  irrelevant: "Irrelevant",
};

export function VariableClassifier({
  step,
  assignments,
  onChange,
}: VariableClassifierProps) {
  return (
    <div className="grid gap-4">
      {step.variables.map((variable) => (
        <div
          key={variable.id}
          className="grid gap-4 rounded-2xl border border-border/70 bg-background/85 p-4 lg:grid-cols-[1fr_220px]"
        >
          <div className="space-y-1">
            <p className="font-semibold text-foreground">{variable.label}</p>
            <p className="text-sm leading-7 text-muted-foreground">
              {variable.description}
            </p>
          </div>
          <label className="grid gap-2 text-sm">
            <span className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
              Assign role
            </span>
            <select
              value={assignments[variable.id] ?? ""}
              onChange={(event) =>
                onChange({
                  ...assignments,
                  [variable.id]: event.target.value as VariableRole,
                })
              }
              className="h-11 rounded-xl border border-border bg-card px-3 text-foreground outline-none transition focus:border-ring focus:ring-4 focus:ring-ring/20"
            >
              <option value="">Choose a role</option>
              {step.categories.map((category) => (
                <option key={category} value={category}>
                  {roleLabels[category]}
                </option>
              ))}
            </select>
          </label>
        </div>
      ))}
    </div>
  );
}

