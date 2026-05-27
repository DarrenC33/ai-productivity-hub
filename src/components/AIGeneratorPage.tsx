import { ReactNode, useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import ReactMarkdown from "react-markdown";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Sparkles, Copy, Check, Pencil } from "lucide-react";
import { toast } from "sonner";

type Props = {
  title: string;
  description: string;
  icon: ReactNode;
  system: string;
  /** Function turning the structured form into a user prompt for the model */
  buildPrompt: (form: Record<string, string>) => string;
  /** Form field definitions */
  fields: Array<{
    name: string;
    label: string;
    placeholder?: string;
    type?: "input" | "textarea";
    rows?: number;
  }>;
  ctaLabel?: string;
  outputLabel?: string;
};

export function AIGeneratorPage({
  title,
  description,
  icon,
  system,
  buildPrompt,
  fields,
  ctaLabel = "Generate",
  outputLabel = "AI Output",
}: Props) {
  const [form, setForm] = useState<Record<string, string>>({});
  const [editing, setEditing] = useState(false);
  const [edited, setEdited] = useState("");
  const [copied, setCopied] = useState(false);

  const { messages, sendMessage, status, setMessages } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
    onError: (err) => toast.error(err.message || "Something went wrong"),
  });

  const assistant = messages.filter((m) => m.role === "assistant").at(-1);
  const output =
    assistant?.parts.map((p) => (p.type === "text" ? p.text : "")).join("") ?? "";

  const isLoading = status === "submitted" || status === "streaming";

  const handleGenerate = async () => {
    const missing = fields.find((f) => !form[f.name]?.trim());
    if (missing) {
      toast.error(`Please fill in: ${missing.label}`);
      return;
    }
    setEditing(false);
    setEdited("");
    setMessages([]);
    await sendMessage(
      { text: buildPrompt(form) },
      { body: { system } },
    );
  };

  const displayed = editing ? edited : output;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(displayed);
    setCopied(true);
    toast.success("Copied to clipboard");
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6">
      <header className="flex items-start gap-4">
        <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/30">
          {icon}
        </div>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
            {title}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-4 border-border/60 bg-card/60 p-5 backdrop-blur">
          <h2 className="font-display text-lg font-semibold">Inputs</h2>
          {fields.map((f) => (
            <div key={f.name} className="space-y-2">
              <label className="text-sm font-medium text-foreground/90">
                {f.label}
              </label>
              {f.type === "textarea" ? (
                <Textarea
                  rows={f.rows ?? 4}
                  placeholder={f.placeholder}
                  value={form[f.name] ?? ""}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, [f.name]: e.target.value }))
                  }
                  className="resize-y bg-background/40"
                />
              ) : (
                <input
                  type="text"
                  placeholder={f.placeholder}
                  value={form[f.name] ?? ""}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, [f.name]: e.target.value }))
                  }
                  className="h-10 w-full rounded-md border border-input bg-background/40 px-3 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
                />
              )}
            </div>
          ))}
          <Button
            onClick={handleGenerate}
            disabled={isLoading}
            className="w-full gap-2"
            size="lg"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Generating…
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" /> {ctaLabel}
              </>
            )}
          </Button>
        </Card>

        <Card className="flex min-h-[420px] flex-col border-border/60 bg-card/60 p-5 backdrop-blur">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold">{outputLabel}</h2>
            {output && (
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    if (!editing) setEdited(output);
                    setEditing((v) => !v);
                  }}
                  className="gap-1.5"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  {editing ? "Preview" : "Edit"}
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={handleCopy}
                  className="gap-1.5"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  Copy
                </Button>
              </div>
            )}
          </div>
          <div className="flex-1 overflow-auto">
            {!output && !isLoading && (
              <div className="grid h-full place-items-center text-center text-sm text-muted-foreground">
                <div>
                  <Sparkles className="mx-auto h-8 w-8 opacity-40" />
                  <p className="mt-2">
                    Fill in the inputs and generate to see results here.
                  </p>
                </div>
              </div>
            )}
            {isLoading && !output && (
              <div className="grid h-full place-items-center text-sm text-muted-foreground">
                <Loader2 className="h-6 w-6 animate-spin" />
              </div>
            )}
            {editing ? (
              <Textarea
                value={edited}
                onChange={(e) => setEdited(e.target.value)}
                className="h-full min-h-[360px] resize-none bg-background/40 font-mono text-sm"
              />
            ) : (
              output && (
                <article className="prose prose-invert prose-sm max-w-none prose-headings:font-display prose-headings:tracking-tight prose-p:leading-relaxed prose-strong:text-foreground">
                  <ReactMarkdown>{output}</ReactMarkdown>
                </article>
              )
            )}
          </div>
        </Card>
      </div>

      <p className="text-xs text-muted-foreground">
        AI outputs may contain mistakes. Review and edit before sharing or
        acting on them.
      </p>
    </div>
  );
}
