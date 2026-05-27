# AI Workplace Productivity Assistant

A modern, responsive web application that helps professionals automate everyday workplace tasks using AI. Built with TanStack Start, React 19, Tailwind CSS v4, and the Lovable AI Gateway.

🔗 **Live preview:** https://id-preview--7fd6b777-4478-4c03-9949-9d6d7d3f63f2.lovable.app
🚀 **Published:** https://darrenc-aiproductivityassisstant.lovable.app

---

## ✨ Features

- **📧 Smart Email Generator** — Draft professional emails by specifying recipient, tone, and purpose.
- **📝 Meeting Notes Summarizer** — Paste a transcript and get structured summaries with action items.
- **✅ AI Task Planner** — Turn goals into prioritized, time-boxed plans.
- **🔍 AI Research Assistant** — Generate concise briefings on any topic.
- **💬 AI Chatbot** — Full conversational interface with suggested prompts and threaded history.

### UX Highlights

- Modern dashboard with collapsible **sidebar navigation**
- Fully **responsive** (mobile → desktop)
- **Structured AI prompts** behind each tool for consistent output
- **Editable AI outputs** — tweak any generated result before using it
- **Responsible AI disclaimer** visible on the dashboard
- Streaming responses powered by the Vercel AI SDK
- Dark "Midnight Indigo" theme with Space Grotesk + DM Sans typography

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | [TanStack Start](https://tanstack.com/start) v1 (React 19, SSR) |
| Build tool | Vite 7 |
| Styling | Tailwind CSS v4 + shadcn/ui (new-york) |
| AI | Vercel AI SDK + Lovable AI Gateway (`google/gemini-3-flash-preview`) |
| Routing | TanStack Router (file-based) |
| Data | TanStack Query |
| Runtime | Cloudflare Workers (via `@cloudflare/vite-plugin`) |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── AIGeneratorPage.tsx     # Reusable form + streaming output shell
│   ├── AppSidebar.tsx          # Collapsible sidebar nav
│   └── ui/                     # shadcn/ui primitives
├── lib/
│   ├── ai-gateway.server.ts    # Lovable AI Gateway provider
│   └── fonts.ts                # @fontsource imports
├── routes/
│   ├── __root.tsx              # Root layout + SEO
│   ├── _app.tsx                # Sidebar layout (pathless)
│   ├── _app/
│   │   ├── index.tsx           # Dashboard
│   │   ├── email.tsx           # Smart Email Generator
│   │   ├── meeting.tsx         # Meeting Notes Summarizer
│   │   ├── tasks.tsx           # AI Task Planner
│   │   ├── research.tsx        # AI Research Assistant
│   │   └── chat.tsx            # AI Chatbot
│   └── api/chat.ts             # Streaming POST endpoint
└── styles.css                  # Design tokens (oklch) + theme
```

---

## 🚀 Getting Started

```bash
# Install dependencies
bun install

# Start the dev server
bun run dev

# Build for production
bun run build
```

### Environment

The chat endpoint expects a `LOVABLE_API_KEY` available to the server runtime. In Lovable, this is provided automatically via the AI Gateway — no manual setup required.

---

## 🤖 How AI Calls Work

Every tool ultimately POSTs to `/api/chat` with a structured `messages` array and an optional `system` prompt. The server route uses `streamText` from the AI SDK and returns a UI message stream:

```ts
// src/routes/api/chat.ts (excerpt)
const result = streamText({
  model: gateway("google/gemini-3-flash-preview"),
  system: system ?? DEFAULT_SYSTEM,
  messages: await convertToModelMessages(messages),
});
return result.toUIMessageStreamResponse({ originalMessages: messages });
```

Each feature page wraps `AIGeneratorPage`, which composes a structured prompt from its form fields, streams the response, and renders editable markdown.

---

## ⚠️ Responsible AI

AI outputs may contain inaccuracies, bias, or fabricated details. Always:
- Review generated content before sending, sharing, or acting on it
- Avoid pasting confidential or regulated data into prompts
- Treat outputs as a draft, not a source of truth

A disclaimer banner is shown on the dashboard for end users.

---

## 📜 License

MIT — built with [Lovable](https://lovable.dev).
