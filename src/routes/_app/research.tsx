import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { AIGeneratorPage } from "@/components/AIGeneratorPage";

export const Route = createFileRoute("/_app/research")({
  component: ResearchPage,
});

function ResearchPage() {
  return (
    <AIGeneratorPage
      title="AI Research Assistant"
      description="Get a structured briefing on any topic — based on the model's general knowledge."
      icon={<Search className="h-6 w-6" />}
      system="You are a research analyst. Produce a clear, well-structured briefing in markdown with: ## TL;DR, ## Background, ## Key Points, ## Pros & Cons, ## Open Questions, ## Suggested Next Steps. Be balanced and acknowledge uncertainty. Note that you cannot access the live web — base your answer on general knowledge and flag anything time-sensitive."
      ctaLabel="Research Topic"
      outputLabel="Research Briefing"
      fields={[
        { name: "topic", label: "Topic / question", type: "textarea", rows: 3, placeholder: "What do you want to research?" },
        { name: "audience", label: "Audience (optional)", placeholder: "e.g. Executive team, engineers, beginners" },
        { name: "focus", label: "Specific angle (optional)", placeholder: "e.g. Cost, security, market trends" },
      ]}
      buildPrompt={(f) =>
        `Research topic: ${f.topic}\nAudience: ${f.audience || "general professional"}\nAngle: ${f.focus || "balanced overview"}`
      }
    />
  );
}
