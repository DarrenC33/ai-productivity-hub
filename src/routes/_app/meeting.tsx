import { createFileRoute } from "@tanstack/react-router";
import { FileText } from "lucide-react";
import { AIGeneratorPage } from "@/components/AIGeneratorPage";

export const Route = createFileRoute("/_app/meeting")({
  component: MeetingPage,
});

function MeetingPage() {
  return (
    <AIGeneratorPage
      title="Meeting Notes Summarizer"
      description="Turn raw notes or transcripts into a structured summary with action items."
      icon={<FileText className="h-6 w-6" />}
      system="You are an executive assistant who summarizes meeting notes. Always output markdown with these sections: ## Summary, ## Key Decisions, ## Action Items (with owner and due date when mentioned), ## Open Questions, ## Next Steps. Be faithful to the source — do not invent facts."
      ctaLabel="Summarize Notes"
      outputLabel="Meeting Summary"
      fields={[
        { name: "title", label: "Meeting title", placeholder: "e.g. Q3 Product Planning" },
        { name: "attendees", label: "Attendees (optional)", placeholder: "e.g. Alex, Priya, Jordan" },
        { name: "notes", label: "Raw notes or transcript", type: "textarea", rows: 12, placeholder: "Paste your meeting notes here…" },
      ]}
      buildPrompt={(f) =>
        `Summarize the following meeting notes.\n\nMeeting: ${f.title}\nAttendees: ${f.attendees || "(not provided)"}\n\nNotes:\n"""\n${f.notes}\n"""`
      }
    />
  );
}
