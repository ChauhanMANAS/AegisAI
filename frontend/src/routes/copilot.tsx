import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Send, Sparkles, MessageSquare, Plus, Zap, Wand2, BarChart3, Shield, Lightbulb } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/copilot")({
  head: () => ({
    meta: [
      { title: "AI Copilot · AegisAI" },
      { name: "description", content: "Your enterprise AI analyst — explain losses, generate briefs, and propose rebalances in natural language." },
      { property: "og:title", content: "AI Copilot · AegisAI" },
      { property: "og:description", content: "Enterprise AI analyst for portfolio decisions." },
    ],
  }),
  component: CopilotPage,
});

const history = [
  { id: 1, title: "Explain today's losses in Consumer bucket", time: "2h ago" },
  { id: 2, title: "Q3 rebalance proposal", time: "Yesterday" },
  { id: 3, title: "Nvidia earnings brief", time: "2d ago" },
  { id: 4, title: "Compare Sharpe vs. benchmark", time: "3d ago" },
  { id: 5, title: "Concentration risk analysis", time: "1w ago" },
];

const suggested = [
  { icon: Shield, text: "Why is my portfolio risky?" },
  { icon: BarChart3, text: "Generate an investment brief for today" },
  { icon: Lightbulb, text: "Explain today's losses in one paragraph" },
  { icon: Wand2, text: "Suggest a diversification plan" },
  { icon: Zap, text: "Predict optimal Q3 allocation" },
];

function CopilotPage() {
  const [input, setInput] = useState("");
  const [thread, setThread] = useState([
    {
      role: "user" as const,
      content: "Give me a one-paragraph brief on today's performance and the top risk to watch.",
    },
    {
      role: "assistant" as const,
      content: `Your portfolio is **up +0.86%** intraday, outperforming the S&P 500 by **14 bps**. The rally is being led by **NVDA (+2.34%)** and **META (+3.12%)**, both contributing ~$52k of unrealized gain. Diversification score is stable at **78/100**, but Technology weight sits at **42.4%**, which is 5.4 points over your policy band. The single biggest risk to monitor is a **concentration drawdown** if the AI-hardware trade rolls over — a 5% pullback in NVDA/META would offset today's entire day's gain.

**Recommendation:** rotate ~$85,000 from NVDA into JPM + XOM to bring Technology weight to ~39% while keeping Sharpe above 1.35.

| Metric        | Now   | Target | Δ      |
|---------------|-------|--------|--------|
| Sharpe        | 1.42  | 1.35+  | ✅     |
| Tech Weight   | 42.4% | 38%    | -4.4pt |
| VaR (95%)     | $42k  | $38k   | -$4k   |

\`\`\`python
# Suggested rebalance
sell(NVDA, notional=55_000)
sell(META, notional=30_000)
buy(JPM, notional=55_000)
buy(XOM, notional=30_000)
\`\`\``,
    },
  ]);

  const send = () => {
    if (!input.trim()) return;
    const q = input;
    setInput("");
    setThread((t) => [
      ...t,
      { role: "user", content: q },
      {
        role: "assistant",
        content:
          "I'd typically pull live analytics to answer that. In this preview I'm running as a **visual mock**, so responses are prewritten. Try the suggested prompts on the right for polished sample outputs.",
      },
    ]);
  };

  return (
    <AppShell>
      <div className="mx-auto grid h-[calc(100vh-3.5rem)] max-w-[1600px] grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)_300px]">
        {/* Left — history */}
        <aside className="hidden border-r border-border/70 p-4 lg:block">
          <Button className="w-full justify-start gap-2 bg-primary/15 text-primary hover:bg-primary/20">
            <Plus className="h-4 w-4" /> New conversation
          </Button>
          <div className="mt-4 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Recent</div>
          <ul className="mt-2 space-y-1">
            {history.map((h) => (
              <li key={h.id}>
                <button className="flex w-full items-start gap-2 rounded-md p-2 text-left text-xs text-foreground/80 hover:bg-card">
                  <MessageSquare className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                  <div className="min-w-0">
                    <div className="truncate">{h.title}</div>
                    <div className="text-[10px] text-muted-foreground">{h.time}</div>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {/* Chat */}
        <section className="flex min-w-0 flex-col">
          <div className="flex items-center gap-3 border-b border-border/70 px-6 py-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-gradient-to-br from-primary to-purple text-primary-foreground">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <div className="text-sm font-semibold text-foreground">Aegis Copilot</div>
              <div className="text-[11px] text-emerald flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald animate-pulse-dot" /> Online · Model v4.2
              </div>
            </div>
            <div className="ml-auto flex items-center gap-2 text-[10px] text-muted-foreground">
              <span className="rounded-full border border-border bg-card px-2 py-0.5">Portfolio context</span>
              <span className="rounded-full border border-border bg-card px-2 py-0.5">Realtime data</span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto scrollbar-thin px-6 py-6">
            <div className="mx-auto max-w-3xl space-y-6">
              {thread.map((m, i) => (
                <div key={i} className={cn("flex gap-3", m.role === "user" && "flex-row-reverse")}>
                  <div
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-xs font-semibold",
                      m.role === "assistant"
                        ? "bg-gradient-to-br from-primary to-purple text-primary-foreground"
                        : "bg-card text-foreground border border-border",
                    )}
                  >
                    {m.role === "assistant" ? <Sparkles className="h-4 w-4" /> : "EC"}
                  </div>
                  <div
                    className={cn(
                      "max-w-[85%] rounded-xl border p-4 text-sm leading-relaxed shadow-[var(--shadow-card)]",
                      m.role === "assistant"
                        ? "border-border/70 bg-card/70 text-foreground"
                        : "border-primary/30 bg-primary/10 text-foreground",
                    )}
                  >
                    <MarkdownLite text={m.content} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-border/70 p-4">
            <div className="mx-auto max-w-3xl">
              <div className="flex items-end gap-2 rounded-xl border border-border/70 bg-card/60 p-2 shadow-[var(--shadow-card)] focus-within:ring-1 focus-within:ring-primary/60">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      send();
                    }
                  }}
                  rows={1}
                  placeholder="Ask Aegis anything about your portfolio…"
                  className="flex-1 resize-none bg-transparent px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
                <Button
                  onClick={send}
                  size="icon"
                  className="h-9 w-9 bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
              <div className="mt-2 text-center text-[10px] text-muted-foreground">
                Copilot may generate approximations. Verify before executing trades.
              </div>
            </div>
          </div>
        </section>

        {/* Right — suggestions */}
        <aside className="hidden border-l border-border/70 p-4 xl:block">
          <div className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Suggested prompts</div>
          <ul className="mt-2 space-y-2">
            {suggested.map((s, i) => (
              <li key={i}>
                <button
                  onClick={() => setInput(s.text)}
                  className="group flex w-full items-start gap-2 rounded-lg border border-border/70 bg-card/60 p-3 text-left text-xs text-foreground hover:border-primary/40"
                >
                  <s.icon className="mt-0.5 h-3.5 w-3.5 text-primary" />
                  <span>{s.text}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-6 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Quick actions</div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {["Generate report", "Rebalance", "Explain risk", "Export CSV"].map((a) => (
              <button
                key={a}
                className="rounded-md border border-border/70 bg-card/60 px-2 py-2 text-[11px] font-medium text-foreground hover:bg-card"
              >
                {a}
              </button>
            ))}
          </div>
        </aside>
      </div>
    </AppShell>
  );
}

// Tiny markdown-ish renderer: **bold**, `code`, ```blocks```, | tables |
function MarkdownLite({ text }: { text: string }) {
  const parts = text.split(/```([\s\S]*?)```/g);
  return (
    <div className="space-y-3">
      {parts.map((part, i) => {
        if (i % 2 === 1) {
          const [lang, ...rest] = part.split("\n");
          return (
            <pre key={i} className="overflow-x-auto rounded-lg border border-border/60 bg-background/60 p-3 text-[11px] leading-relaxed">
              <div className="mb-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{lang}</div>
              <code className="font-mono text-foreground">{rest.join("\n")}</code>
            </pre>
          );
        }
        // handle tables + inline
        const blocks = part.split(/\n\n+/);
        return (
          <div key={i} className="space-y-2">
            {blocks.map((b, j) => {
              if (b.includes("|") && b.split("\n").every((l) => l.trim().startsWith("|"))) {
                const lines = b.trim().split("\n").filter((l) => !/^\s*\|[-|\s]+\|\s*$/.test(l));
                const cells = lines.map((l) => l.split("|").slice(1, -1).map((c) => c.trim()));
                return (
                  <div key={j} className="overflow-hidden rounded-md border border-border/60">
                    <table className="w-full text-[11px]">
                      <thead className="bg-muted/40">
                        <tr>{cells[0].map((c, k) => <th key={k} className="px-2 py-1.5 text-left font-medium text-muted-foreground">{c}</th>)}</tr>
                      </thead>
                      <tbody>
                        {cells.slice(1).map((row, k) => (
                          <tr key={k} className="border-t border-border/40">
                            {row.map((c, l) => <td key={l} className="px-2 py-1.5 tabular-nums">{c}</td>)}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              }
              return <p key={j} dangerouslySetInnerHTML={{ __html: inline(b) }} />;
            })}
          </div>
        );
      })}
    </div>
  );
}
function inline(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>')
    .replace(/`([^`]+)`/g, '<code class="rounded bg-muted px-1 py-0.5 font-mono text-[11px] text-primary">$1</code>');
}
