import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpDown, Download, Filter, Search, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import { AppShell } from "@/components/layout/AppShell";
import { holdings, portfolioValue, fmtCurrency, fmtNumber, type Holding } from "@/lib/mockData";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio · AegisAI" },
      { name: "description", content: "Real-time holdings, P&L, and AI ratings across every position in your portfolio." },
      { property: "og:title", content: "Portfolio · AegisAI" },
      { property: "og:description", content: "Real-time holdings, P&L, and AI ratings across every position." },
    ],
  }),
  component: PortfolioPage,
});

type SortKey = keyof Pick<Holding, "ticker" | "name" | "sector" | "qty" | "avgPrice" | "price" | "changePct" | "weightPct">;

function PortfolioPage() {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<{ key: SortKey; dir: "asc" | "desc" }>({ key: "weightPct", dir: "desc" });

  const rows = useMemo(() => {
    const filtered = holdings.filter(
      (h) => h.ticker.toLowerCase().includes(q.toLowerCase()) || h.name.toLowerCase().includes(q.toLowerCase()),
    );
    const dir = sort.dir === "asc" ? 1 : -1;
    return [...filtered].sort((a, b) => {
      const av = a[sort.key];
      const bv = b[sort.key];
      if (typeof av === "number" && typeof bv === "number") return (av - bv) * dir;
      return String(av).localeCompare(String(bv)) * dir;
    });
  }, [q, sort]);

  const totalPL = holdings.reduce((s, h) => s + (h.price - h.avgPrice) * h.qty, 0);
  const winners = holdings.filter((h) => h.changePct > 0).length;

  return (
    <AppShell>
      <div className="mx-auto max-w-[1600px] px-5 py-6 lg:px-8 lg:py-8">
        <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">Positions</div>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight">Portfolio</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {holdings.length} positions · {fmtCurrency(portfolioValue)} AUM · {winners} winners today
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="rounded-lg border border-border/70 bg-card/60 px-4 py-2">
              <div className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Unrealized P&amp;L</div>
              <div className={cn("mt-0.5 text-lg font-semibold tabular-nums", totalPL >= 0 ? "text-emerald" : "text-destructive")}>
                {totalPL >= 0 ? "+" : ""}{fmtCurrency(totalPL)}
              </div>
            </div>
            <Button variant="outline" size="sm" className="h-9 border-border/70 bg-card/60">
              <Filter className="h-3.5 w-3.5" /> Filters
            </Button>
            <Button size="sm" className="h-9 bg-primary text-primary-foreground hover:bg-primary/90">
              <Download className="h-3.5 w-3.5" /> Export CSV
            </Button>
          </div>
        </header>

        <div className="rounded-xl border border-border/70 bg-card/60 shadow-[var(--shadow-card)]">
          <div className="flex flex-wrap items-center gap-3 border-b border-border/60 p-4">
            <div className="relative w-full max-w-sm">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search ticker or name…"
                className="h-9 rounded-md border-border/70 bg-background/60 pl-9 text-sm"
              />
            </div>
            <div className="ml-auto flex items-center gap-1 text-xs text-muted-foreground">
              <span>Showing</span>
              <span className="font-medium text-foreground">{rows.length}</span>
              <span>of {holdings.length}</span>
            </div>
          </div>

          <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/60 text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                  {([
                    ["ticker", "Asset", "left"],
                    ["sector", "Sector", "left"],
                    ["qty", "Qty", "right"],
                    ["avgPrice", "Avg Price", "right"],
                    ["price", "Current", "right"],
                    ["changePct", "Day", "right"],
                    ["weightPct", "Weight", "right"],
                  ] as const).map(([key, label, align]) => (
                    <th
                      key={key}
                      className={cn("px-4 py-3 font-medium", align === "right" ? "text-right" : "text-left")}
                    >
                      <button
                        onClick={() =>
                          setSort((s) => ({ key: key as SortKey, dir: s.key === key && s.dir === "desc" ? "asc" : "desc" }))
                        }
                        className={cn(
                          "inline-flex items-center gap-1 hover:text-foreground",
                          align === "right" && "flex-row-reverse",
                        )}
                      >
                        {label} <ArrowUpDown className="h-3 w-3 opacity-50" />
                      </button>
                    </th>
                  ))}
                  <th className="px-4 py-3 text-left font-medium">Risk</th>
                  <th className="px-4 py-3 text-left font-medium">AI Rating</th>
                  <th className="px-4 py-3 text-right font-medium">Trend</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((h) => {
                  const pl = (h.price - h.avgPrice) * h.qty;
                  return (
                    <tr key={h.ticker} className="group border-b border-border/40 transition-colors hover:bg-primary/[0.04]">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-md border border-border/60 bg-background/70 text-[10px] font-semibold text-foreground">
                            {h.ticker.slice(0, 2)}
                          </div>
                          <div>
                            <div className="font-medium text-foreground">{h.ticker}</div>
                            <div className="text-xs text-muted-foreground">{h.name}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">{h.sector}</td>
                      <td className="px-4 py-3 text-right tabular-nums">{fmtNumber(h.qty, h.qty < 10 ? 2 : 0)}</td>
                      <td className="px-4 py-3 text-right tabular-nums text-muted-foreground">{fmtCurrency(h.avgPrice, 2)}</td>
                      <td className="px-4 py-3 text-right font-medium tabular-nums">{fmtCurrency(h.price, 2)}</td>
                      <td className={cn("px-4 py-3 text-right tabular-nums", h.changePct >= 0 ? "text-emerald" : "text-destructive")}>
                        <span className="inline-flex items-center gap-0.5">
                          {h.changePct >= 0 ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                          {h.changePct >= 0 ? "+" : ""}{h.changePct.toFixed(2)}%
                        </span>
                        <div className={cn("text-[10px]", pl >= 0 ? "text-emerald/70" : "text-destructive/70")}>
                          {pl >= 0 ? "+" : ""}{fmtCurrency(pl, 0)}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex flex-col items-end gap-1">
                          <span className="text-xs font-medium tabular-nums">{h.weightPct.toFixed(1)}%</span>
                          <div className="h-1 w-16 overflow-hidden rounded-full bg-muted">
                            <div className="h-full bg-gradient-to-r from-primary to-cyan" style={{ width: `${(h.weightPct / 15) * 100}%` }} />
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <Badge
                          variant="secondary"
                          className={cn(
                            "h-5 rounded-sm border-0 text-[10px]",
                            h.risk === "Low" && "bg-emerald/15 text-emerald",
                            h.risk === "Medium" && "bg-warning/15 text-warning",
                            h.risk === "High" && "bg-destructive/15 text-destructive",
                          )}
                        >
                          {h.risk}
                        </Badge>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-[10px] font-medium",
                            h.aiRating === "Strong Buy" && "border-emerald/40 bg-emerald/10 text-emerald",
                            h.aiRating === "Buy" && "border-primary/40 bg-primary/10 text-primary",
                            h.aiRating === "Hold" && "border-border bg-muted text-foreground",
                            h.aiRating === "Sell" && "border-destructive/40 bg-destructive/10 text-destructive",
                          )}
                        >
                          {h.aiRating}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="ml-auto h-8 w-24">
                          <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={h.spark.map((v, i) => ({ i, v }))}>
                              <defs>
                                <linearGradient id={`row-${h.ticker}`} x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="0%" stopColor={h.changePct >= 0 ? "var(--emerald)" : "var(--destructive)"} stopOpacity={0.4} />
                                  <stop offset="100%" stopColor={h.changePct >= 0 ? "var(--emerald)" : "var(--destructive)"} stopOpacity={0} />
                                </linearGradient>
                              </defs>
                              <Area type="monotone" dataKey="v" stroke={h.changePct >= 0 ? "var(--emerald)" : "var(--destructive)"} strokeWidth={1.5} fill={`url(#row-${h.ticker})`} />
                            </AreaChart>
                          </ResponsiveContainer>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between border-t border-border/60 p-3 text-xs text-muted-foreground">
            <span>Page 1 of 1</span>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="h-7 border-border/70 bg-background/40" disabled>Previous</Button>
              <Button variant="outline" size="sm" className="h-7 border-border/70 bg-background/40" disabled>Next</Button>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
