import { createFileRoute } from "@tanstack/react-router";
import { Mail } from "lucide-react";
import { AIGeneratorPage } from "@/components/AIGeneratorPage";

export const Route = createFileRoute("/_app/email")({
  component: EmailPage,
});

function EmailPage() {
  return (
    <AIGeneratorPage
      title="Smart Email Generator"
      description="Draft clear, on-tone emails from a few structured inputs."
      icon={<Mail className="h-6 w-6" />}
      system="You are an expert business communication assistant. Write professional, concise, and well-structured emails. Match the requested tone exactly. Use a clear subject line, greeting, body, and sign-off. Use markdown with a Subject as a heading."
      ctaLabel="Generate Email"
      outputLabel="Generated Email"
      fields={[
        { name: "recipient", label: "Recipient", placeholder: "e.g. My manager, Sarah from Acme Corp" },
        { name: "purpose", label: "Purpose", type: "textarea", rows: 3, placeholder: "What is this email about? What outcome do you want?" },
        { name: "tone", label: "Tone", placeholder: "e.g. Friendly, formal, persuasive, apologetic" },
        { name: "context", label: "Additional context (optional)", type: "textarea", rows: 3, placeholder: "Background, prior conversation, deadlines…" },
      ]}
      buildPrompt={(f) =>
        `Write an email with the following details:\n\nRecipient: ${f.recipient}\nTone: ${f.tone}\nPurpose: ${f.purpose}\nAdditional context: ${f.context || "(none)"}\n\nFormat:\n**Subject:** ...\n\nGreeting,\n\nBody (concise, well-structured)\n\nSign-off`
      }
    />
  );
}
