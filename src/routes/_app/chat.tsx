import { createFileRoute } from "@tanstack/react-router";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { MessageSquare, Send, Loader2, Sparkles, RotateCcw } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/chat")({
  component: ChatPage,
});

const SYSTEM =
  "You are a friendly, knowledgeable AI workplace assistant. Help with writing, brainstorming, summarizing, planning, and answering questions. Be concise but thorough, format responses with markdown when helpful, and acknowledge when you're not sure.";

const SUGGESTIONS = [
  "Help me prepare for a performance review",
  "Brainstorm icebreakers for a remote team",
  "Explain OKRs vs KPIs simply",
  "Draft a polite decline to a meeting invite",
];

function ChatPage() {
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const { messages, sendMessage, status, setMessages } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
    onError: (err) => toast.error(err.message || "Something went wrong"),
  });

  const isLoading = status === "submitted" || status === "streaming";

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, status]);

  useEffect(() => {
    inputRef.current?.focus();
  }, [status]);

  const submit = async (text: string) => {
    const t = text.trim();
    if (!t || isLoading) return;
    setInput("");
    await sendMessage({ text: t }, { body: { system: SYSTEM } });
  };

  return (
    <div className="mx-auto flex h-[calc(100vh-7rem)] w-full max-w-4xl flex-col">
      <header className="mb-4 flex items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/30">
            <MessageSquare className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
              AI Chatbot
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              A general-purpose assistant for workplace questions.
            </p>
          </div>
        </div>
        {messages.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setMessages([])}
            className="gap-1.5"
          >
            <RotateCcw className="h-3.5 w-3.5" /> New chat
          </Button>
        )}
      </header>

      <Card className="flex flex-1 flex-col overflow-hidden border-border/60 bg-card/60 backdrop-blur">
        <div ref={scrollRef} className="flex-1 space-y-6 overflow-y-auto p-5">
          {messages.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-6 text-center">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-lg shadow-primary/30">
                <Sparkles className="h-7 w-7" />
              </div>
              <div>
                <h2 className="font-display text-xl font-semibold">
                  How can I help today?
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Ask anything, or try a suggestion below.
                </p>
              </div>
              <div className="grid w-full max-w-xl gap-2 sm:grid-cols-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => submit(s)}
                    className="rounded-lg border border-border/60 bg-card/60 p-3 text-left text-sm text-foreground/90 transition hover:border-primary/40 hover:bg-card/80"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((m) => {
              const text = m.parts
                .map((p) => (p.type === "text" ? p.text : ""))
                .join("");
              const isUser = m.role === "user";
              return (
                <div
                  key={m.id}
                  className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                >
                  {isUser ? (
                    <div className="max-w-[80%] rounded-2xl rounded-br-sm bg-primary px-4 py-2.5 text-sm text-primary-foreground shadow-sm">
                      {text}
                    </div>
                  ) : (
                    <article className="prose prose-invert prose-sm max-w-[85%] prose-headings:font-display prose-p:leading-relaxed prose-pre:bg-muted">
                      <ReactMarkdown>{text || "…"}</ReactMarkdown>
                    </article>
                  )}
                </div>
              );
            })
          )}
          {status === "submitted" && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" /> Thinking…
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit(input);
          }}
          className="border-t border-border/60 bg-background/40 p-3"
        >
          <div className="flex items-end gap-2">
            <Textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  submit(input);
                }
              }}
              placeholder="Message the assistant…  (Shift+Enter for newline)"
              rows={1}
              className="min-h-[44px] resize-none bg-background/40"
            />
            <Button
              type="submit"
              size="icon"
              disabled={isLoading || !input.trim()}
              className="h-11 w-11 shrink-0"
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
            </Button>
          </div>
          <p className="mt-2 text-[11px] text-muted-foreground">
            AI may produce inaccurate information. Verify important details.
          </p>
        </form>
      </Card>
    </div>
  );
}
