import { AlertTriangle, CheckCircle2, Info, Sparkles, TrendingUp } from "lucide-react";
import { news, aiInsights, alerts, transactions, fmtCurrency } from "@/lib/mockData";
import { cn } from "@/lib/utils";

const sentimentDot = {
  positive: "bg-emerald",
  neutral: "bg-muted-foreground",
  negative: "bg-destructive",
} as const;

const severityIcon = {
  good: CheckCircle2,
  warn: AlertTriangle,
  info: Info,
} as const;
const severityColor = {
  good: "text-emerald",
  warn: "text-warning",
  info: "text-cyan",
} as const;

const levelDot = { high: "bg-destructive", info: "bg-primary", low: "bg-muted-foreground" } as const;

export function RightRail() {
  return (
    <aside className="flex flex-col gap-4">
      {/* AI Summary */}
      <div className="relative overflow-hidden rounded-xl border border-primary/25 bg-gradient-to-br from-primary/10 via-card/70 to-purple/10 p-4 shadow-[var(--shadow-card)]">
        <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/25 blur-3xl" />
        <div className="relative flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/20 text-primary ring-1 ring-primary/40">
            <Sparkles className="h-3.5 w-3.5" />
          </div>
          <span className="text-xs font-medium text-foreground">Aegis Copilot</span>
          <span className="ml-auto text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Live</span>
        </div>
        <p className="relative mt-3 text-sm leading-relaxed text-foreground/90">
          Portfolio up{" "}
          <span className="font-semibold text-emerald">+0.86%</span> today, outperforming benchmark by
          14bps. Tech leadership continues (<span className="font-semibold">NVDA +2.34%</span>,{" "}
          <span className="font-semibold">META +3.12%</span>). Watch{" "}
          <span className="font-semibold">TSLA</span> — momentum negative on 5-day window.
        </p>
        <button className="relative mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary hover:text-primary/80">
          Open full brief <TrendingUp className="h-3 w-3" />
        </button>
      </div>

      {/* Alerts */}
      <Section title="Upcoming Alerts" count={alerts.length}>
        <ul className="divide-y divide-border/60">
          {alerts.map((a, i) => (
            <li key={i} className="flex items-start gap-3 py-2.5">
              <span className={cn("mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full", levelDot[a.level])} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                  <span>{a.kind}</span>
                  <span>·</span>
                  <span>{a.time}</span>
                </div>
                <p className="mt-0.5 text-xs leading-snug text-foreground">{a.title}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* News */}
      <Section title="Market News" count={news.length}>
        <ul className="divide-y divide-border/60">
          {news.slice(0, 5).map((n, i) => (
            <li key={i} className="flex items-start gap-3 py-2.5">
              <span className={cn("mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full", sentimentDot[n.sentiment])} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                  <span>{n.source}</span>
                  <span>·</span>
                  <span>{n.tag}</span>
                  <span className="ml-auto text-muted-foreground/70">{n.time}</span>
                </div>
                <p className="mt-0.5 text-xs leading-snug text-foreground">{n.title}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* AI Insights */}
      <Section title="Recent AI Insights" count={aiInsights.length}>
        <ul className="space-y-2">
          {aiInsights.map((ins, i) => {
            const Icon = severityIcon[ins.severity];
            return (
              <li key={i} className="rounded-lg border border-border/50 bg-background/30 p-2.5">
                <div className="flex items-start gap-2">
                  <Icon className={cn("mt-0.5 h-3.5 w-3.5 shrink-0", severityColor[ins.severity])} />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-foreground">{ins.title}</p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">{ins.detail}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* Transactions */}
      <Section title="Latest Transactions" count={transactions.length}>
        <ul className="divide-y divide-border/60">
          {transactions.slice(0, 5).map((t) => (
            <li key={t.id} className="flex items-center justify-between py-2 text-xs">
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "flex h-6 w-10 items-center justify-center rounded-md text-[10px] font-semibold",
                    t.type === "BUY" && "bg-emerald/15 text-emerald",
                    t.type === "SELL" && "bg-destructive/15 text-destructive",
                    t.type === "DIV" && "bg-cyan/15 text-cyan",
                  )}
                >
                  {t.type}
                </span>
                <div>
                  <div className="font-medium text-foreground">{t.ticker}</div>
                  <div className="text-[10px] text-muted-foreground">{t.date}</div>
                </div>
              </div>
              <span className="font-medium tabular-nums text-foreground">{fmtCurrency(t.total, 2)}</span>
            </li>
          ))}
        </ul>
      </Section>
    </aside>
  );
}

function Section({ title, count, children }: { title: string; count?: number; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border/70 bg-card/60 p-4 shadow-[var(--shadow-card)]">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">{title}</h3>
        {count !== undefined && (
          <span className="rounded-full border border-border bg-background/40 px-1.5 py-0.5 text-[10px] text-muted-foreground">
            {count}
          </span>
        )}
      </div>
      {children}
    </div>
  );
}
