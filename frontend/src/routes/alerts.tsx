import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, TrendingUp, Sparkles, Info, Bell } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/alerts")({
  head: () => ({
    meta: [
      { title: "Notifications · AegisAI" },
      { name: "description", content: "Risk alerts, market events, AI recommendations, and system messages." },
    ],
  }),
  component: AlertsPage,
});

const items = [
  { icon: AlertTriangle, kind: "Risk", title: "VaR breach on Consumer bucket", detail: "Daily VaR exceeded threshold of $40k. Current: $42,120.", time: "2m ago", unread: true, tone: "destructive" as const },
  { icon: TrendingUp, kind: "Market", title: "META up 3.1% intraday", detail: "Position gain +$12,842. Breaking resistance at $540.", time: "18m ago", unread: true, tone: "emerald" as const },
  { icon: Sparkles, kind: "AI", title: "Rebalance plan ready for review", detail: "Copilot generated Q3 rebalance targeting Sharpe 1.45+.", time: "1h ago", unread: true, tone: "primary" as const },
  { icon: Info, kind: "System", title: "End-of-day report ready", detail: "Weekly portfolio report is available in Reports.", time: "3h ago", unread: true, tone: "cyan" as const },
  { icon: AlertTriangle, kind: "Risk", title: "TSLA drawdown -2.18%", detail: "5-day momentum negative. Consider risk trim.", time: "5h ago", unread: false, tone: "warning" as const },
  { icon: TrendingUp, kind: "Market", title: "BTC breaks $68k", detail: "Institutional inflow surge reported.", time: "Yesterday", unread: false, tone: "cyan" as const },
  { icon: Sparkles, kind: "AI", title: "Sharpe ratio at 3-month high", detail: "Risk-adjusted return improved to 1.42.", time: "Yesterday", unread: false, tone: "emerald" as const },
];

const toneClasses = {
  destructive: "border-destructive/40 bg-destructive/10 text-destructive",
  emerald: "border-emerald/40 bg-emerald/10 text-emerald",
  primary: "border-primary/40 bg-primary/10 text-primary",
  cyan: "border-cyan/40 bg-cyan/10 text-cyan",
  warning: "border-warning/40 bg-warning/10 text-warning",
} as const;

function AlertsPage() {
  const unread = items.filter((i) => i.unread).length;
  const filters = ["All", "Risk", "Market", "AI", "System"];
  return (
    <AppShell>
      <div className="mx-auto max-w-4xl px-5 py-6 lg:px-8 lg:py-8">
        <header className="mb-6 flex items-end justify-between">
          <div>
            <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">Center</div>
            <h1 className="mt-1 flex items-center gap-3 text-3xl font-semibold tracking-tight">
              <Bell className="h-6 w-6 text-primary" />
              Notifications
              <span className="rounded-full bg-destructive/15 px-2 py-0.5 text-xs font-medium text-destructive">
                {unread} unread
              </span>
            </h1>
          </div>
          <button className="text-xs text-muted-foreground hover:text-foreground">Mark all as read</button>
        </header>

        <div className="mb-4 flex items-center gap-1 rounded-md border border-border/70 bg-card/60 p-1">
          {filters.map((f, i) => (
            <button
              key={f}
              className={cn(
                "flex-1 rounded px-3 py-1.5 text-xs font-medium transition-colors",
                i === 0 ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <ul className="space-y-2">
          {items.map((n, i) => (
            <li
              key={i}
              className={cn(
                "flex items-start gap-3 rounded-xl border border-border/70 bg-card/60 p-4 shadow-[var(--shadow-card)] transition-colors hover:bg-card",
                n.unread && "ring-1 ring-primary/20",
              )}
            >
              <div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border", toneClasses[n.tone])}>
                <n.icon className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{n.kind}</span>
                  <span className="text-sm font-medium text-foreground">{n.title}</span>
                  {n.unread && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary" />}
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{n.detail}</p>
                <span className="mt-1 block text-[10px] text-muted-foreground/70">{n.time}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </AppShell>
  );
}
