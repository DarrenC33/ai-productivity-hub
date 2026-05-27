import { createFileRoute } from "@tanstack/react-router";
import { ListChecks } from "lucide-react";
import { AIGeneratorPage } from "@/components/AIGeneratorPage";

export const Route = createFileRoute("/_app/tasks")({
  component: TasksPage,
});

function TasksPage() {
  return (
    <AIGeneratorPage
      title="AI Task Planner"
      description="Break a goal into a prioritized, time-boxed plan."
      icon={<ListChecks className="h-6 w-6" />}
      system="You are a productivity coach. Given a goal and constraints, produce a prioritized task plan in markdown with: ## Plan Overview, ## Tasks (as a checklist with priority [P0/P1/P2], estimated time, and dependencies), ## Suggested Schedule, ## Risks & Mitigations. Be realistic and concrete."
      ctaLabel="Build Plan"
      outputLabel="Task Plan"
      fields={[
        { name: "goal", label: "Goal", type: "textarea", rows: 3, placeholder: "What do you want to achieve?" },
        { name: "deadline", label: "Deadline / timeframe", placeholder: "e.g. By next Friday, over 2 weeks" },
        { name: "constraints", label: "Constraints (optional)", type: "textarea", rows: 3, placeholder: "Available hours per day, team size, blockers…" },
      ]}
      buildPrompt={(f) =>
        `Create a task plan.\n\nGoal: ${f.goal}\nDeadline: ${f.deadline}\nConstraints: ${f.constraints || "(none)"}\n`
      }
    />
  );
}
