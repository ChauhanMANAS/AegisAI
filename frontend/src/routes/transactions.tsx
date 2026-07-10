import { createFileRoute } from "@tanstack/react-router";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Search, Calendar } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { transactions, fmtCurrency } from "@/lib/mockData";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/transactions")({
  head: () => ({
    meta: [
      { title: "Transactions · AegisAI" },
      { name: "description", content: "Trade history, settlements, and volume analytics across all accounts." },
    ],
  }),
  component: TransactionsPage,
});

const volume = Array.from({ length: 14 }, (_, i) => ({
  day: `D${i + 1}`,
  buy: 20 + Math.round(Math.abs(Math.sin(i * 0.7)) * 40),
  sell: 12 + Math.round(Math.abs(Math.cos(i * 0.6)) * 28),
}));

function TransactionsPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-[1600px] px-5 py-6 lg:px-8 lg:py-8">
        <header className="mb-6">
          <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">Ledger</div>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">Transactions</h1>
          <p className="mt-1 text-sm text-muted-foreground">All trades, dividends, and settlements.</p>
        </header>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_360px]">
          {/* Table */}
          <div className="rounded-xl border border-border/70 bg-card/60 shadow-[var(--shadow-card)]">
            <div className="flex flex-wrap items-center gap-2 border-b border-border/60 p-4">
              <div className="relative w-full max-w-xs">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Search transactions…" className="h-9 rounded-md border-border/70 bg-background/60 pl-9 text-sm" />
              </div>
              <button className="inline-flex h-9 items-center gap-2 rounded-md border border-border/70 bg-background/60 px-3 text-xs font-medium text-foreground">
                <Calendar className="h-3.5 w-3.5" /> Last 30 days
              </button>
              <div className="ml-auto flex items-center gap-2 text-xs">
                {["All", "Buy", "Sell", "Div"].map((t, i) => (
                  <button
                    key={t}
                    className={cn(
                      "rounded-md px-2 py-1",
                      i === 0 ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto scrollbar-thin">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border/60 text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                    <th className="px-4 py-3 text-left font-medium">ID</th>
                    <th className="px-4 py-3 text-left font-medium">Date</th>
                    <th className="px-4 py-3 text-left font-medium">Type</th>
                    <th className="px-4 py-3 text-left font-medium">Ticker</th>
                    <th className="px-4 py-3 text-right font-medium">Qty</th>
                    <th className="px-4 py-3 text-right font-medium">Price</th>
                    <th className="px-4 py-3 text-right font-medium">Total</th>
                    <th className="px-4 py-3 text-left font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((t) => (
                    <tr key={t.id} className="border-b border-border/40 transition-colors hover:bg-primary/[0.04]">
                      <td className="px-4 py-3 font-mono text-[11px] text-muted-foreground">{t.id}</td>
                      <td className="px-4 py-3 text-muted-foreground">{t.date}</td>
                      <td className="px-4 py-3">
                        <span className={cn(
                          "rounded-md px-1.5 py-0.5 text-[10px] font-semibold",
                          t.type === "BUY" && "bg-emerald/15 text-emerald",
                          t.type === "SELL" && "bg-destructive/15 text-destructive",
                          t.type === "DIV" && "bg-cyan/15 text-cyan",
                        )}>{t.type}</span>
                      </td>
                      <td className="px-4 py-3 font-medium">{t.ticker}</td>
                      <td className="px-4 py-3 text-right tabular-nums">{t.qty}</td>
                      <td className="px-4 py-3 text-right tabular-nums text-muted-foreground">{fmtCurrency(t.price, 2)}</td>
                      <td className="px-4 py-3 text-right font-medium tabular-nums">{fmtCurrency(t.total, 2)}</td>
                      <td className="px-4 py-3">
                        <span className={cn(
                          "rounded-full border px-2 py-0.5 text-[10px] font-medium",
                          t.status === "Settled" && "border-emerald/40 bg-emerald/10 text-emerald",
                          t.status === "Pending" && "border-warning/40 bg-warning/10 text-warning",
                        )}>{t.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Volume chart */}
          <div className="rounded-xl border border-border/70 bg-card/60 p-5 shadow-[var(--shadow-card)]">
            <div className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Daily Volume</div>
            <div className="mt-1 text-sm text-foreground">Last 14 days</div>
            <div className="mt-3 h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={volume} margin={{ top: 6, right: 8, left: -20, bottom: 0 }}>
                  <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="day" tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} tickLine={false} axisLine={false} />
                  <Tooltip cursor={{ fill: "var(--muted)", opacity: 0.3 }} contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                  <Bar dataKey="buy" stackId="a" fill="var(--emerald)" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="sell" stackId="a" fill="var(--destructive)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-md border border-border/50 bg-background/40 p-2">
                <div className="text-[10px] uppercase tracking-[0.14em] text-emerald">Buys</div>
                <div className="text-lg font-semibold tabular-nums text-foreground">$268k</div>
              </div>
              <div className="rounded-md border border-border/50 bg-background/40 p-2">
                <div className="text-[10px] uppercase tracking-[0.14em] text-destructive">Sells</div>
                <div className="text-lg font-semibold tabular-nums text-foreground">$142k</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
