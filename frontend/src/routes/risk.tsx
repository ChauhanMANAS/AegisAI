import { createFileRoute } from "@tanstack/react-router";
import {
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  RadialBar,
  RadialBarChart,
  PolarRadiusAxis,
  Area,
  AreaChart,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { AppShell } from "@/components/layout/AppShell";
import { risk, radar, correlation, performanceSeries, fmtCurrency } from "@/lib/mockData";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/risk")({
  head: () => ({
    meta: [
      { title: "Risk Intelligence · AegisAI" },
      { name: "description", content: "VaR, volatility, Sharpe, drawdown, and correlation analytics with AI-driven insights." },
      { property: "og:title", content: "Risk Intelligence · AegisAI" },
      { property: "og:description", content: "VaR, volatility, Sharpe, drawdown, and correlation analytics." },
    ],
  }),
  component: RiskPage,
});

const drawdown = performanceSeries(120).map((d, i) => ({
  date: d.date,
  dd: -Math.abs(Math.sin(i * 0.15) + Math.cos(i * 0.09)) * 4,
}));

function RiskPage() {
  const metrics = [
    { label: "Value at Risk (95%)", value: fmtCurrency(risk.var), tone: "destructive" as const, delta: "-2.1%" },
    { label: "Volatility (ann.)", value: `${risk.volatility}%`, tone: "warning" as const, delta: "+0.3%" },
    { label: "Sharpe Ratio", value: risk.sharpe.toFixed(2), tone: "emerald" as const, delta: "+0.08" },
    { label: "Sortino Ratio", value: risk.sortino.toFixed(2), tone: "emerald" as const, delta: "+0.11" },
    { label: "Max Drawdown", value: `${risk.maxDrawdown}%`, tone: "destructive" as const, delta: "+0.4%" },
    { label: "Beta", value: risk.beta.toFixed(2), tone: "cyan" as const, delta: "-0.02" },
    { label: "Alpha", value: `${risk.alpha}%`, tone: "primary" as const, delta: "+0.6%" },
    { label: "Expected Shortfall", value: `${risk.expectedShortfall}%`, tone: "warning" as const, delta: "-0.1%" },
  ];
  const toneClass: Record<string, string> = {
    destructive: "text-destructive",
    warning: "text-warning",
    emerald: "text-emerald",
    cyan: "text-cyan",
    primary: "text-primary",
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-[1600px] px-5 py-6 lg:px-8 lg:py-8">
        <header className="mb-6">
          <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">Analytics</div>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">Risk Intelligence</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Multi-dimensional risk decomposition, correlation, and stress testing.
          </p>
        </header>

        {/* Health gauge + metrics */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[320px_minmax(0,1fr)]">
          <div className="rounded-xl border border-border/70 bg-card/60 p-5 shadow-[var(--shadow-card)]">
            <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">Portfolio Health</div>
            <div className="relative mt-3 h-56">
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart
                  innerRadius="70%"
                  outerRadius="100%"
                  data={[{ name: "score", value: risk.health, fill: "var(--primary)" }]}
                  startAngle={220}
                  endAngle={-40}
                >
                  <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                  <RadialBar background={{ fill: "var(--muted)" }} dataKey="value" cornerRadius={12} />
                </RadialBarChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-semibold tabular-nums text-foreground">{risk.health}</span>
                <span className="text-xs text-emerald">Healthy</span>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
              <div className="rounded-md bg-background/40 p-2">
                <div className="text-emerald">Low</div>
                <div className="text-muted-foreground">0-40</div>
              </div>
              <div className="rounded-md bg-background/40 p-2 ring-1 ring-primary/50">
                <div className="text-primary">Balanced</div>
                <div className="text-muted-foreground">41-80</div>
              </div>
              <div className="rounded-md bg-background/40 p-2">
                <div className="text-destructive">High</div>
                <div className="text-muted-foreground">81-100</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {metrics.map((m) => (
              <div key={m.label} className="rounded-xl border border-border/70 bg-card/60 p-4 shadow-[var(--shadow-card)]">
                <div className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{m.label}</div>
                <div className={cn("mt-2 text-xl font-semibold tabular-nums", toneClass[m.tone])}>{m.value}</div>
                <div className="mt-1 text-[11px] text-muted-foreground">Δ {m.delta}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Radar + Drawdown */}
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-border/70 bg-card/60 p-5 shadow-[var(--shadow-card)]">
            <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">Risk Radar</div>
            <div className="mt-2 h-80">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radar} outerRadius={110}>
                  <PolarGrid stroke="var(--border)" />
                  <PolarAngleAxis dataKey="metric" tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} />
                  <PolarRadiusAxis angle={30} tick={false} axisLine={false} domain={[0, 100]} />
                  <Radar dataKey="score" stroke="var(--primary)" fill="var(--primary)" fillOpacity={0.35} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="rounded-xl border border-border/70 bg-card/60 p-5 shadow-[var(--shadow-card)]">
            <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">Drawdown (120d)</div>
            <div className="mt-2 h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={drawdown} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                  <defs>
                    <linearGradient id="ddArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--destructive)" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="var(--destructive)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="date" tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} tickLine={false} axisLine={false} minTickGap={30} />
                  <YAxis tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}%`} />
                  <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                  <Area type="monotone" dataKey="dd" stroke="var(--destructive)" strokeWidth={2} fill="url(#ddArea)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Correlation matrix */}
        <div className="mt-4 rounded-xl border border-border/70 bg-card/60 p-5 shadow-[var(--shadow-card)]">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">Correlation Matrix</div>
              <div className="mt-1 text-sm text-foreground">Top 6 positions · 90d rolling</div>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
              <span>0.0</span>
              <div className="h-2 w-32 rounded bg-gradient-to-r from-cyan via-primary to-destructive" />
              <span>1.0</span>
            </div>
          </div>
          <div className="mt-4 overflow-x-auto scrollbar-thin">
            <table className="w-full text-xs">
              <thead>
                <tr className="text-muted-foreground">
                  <th className="p-2 text-left"></th>
                  {correlation.map((r) => (
                    <th key={r[0] as string} className="p-2 font-medium">{r[0]}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {correlation.map((row) => (
                  <tr key={row[0] as string}>
                    <td className="p-2 font-medium text-muted-foreground">{row[0]}</td>
                    {row.slice(1).map((v, i) => {
                      const n = v as number;
                      // color from cyan (low) → primary → destructive (high)
                      const alpha = Math.min(1, Math.max(0.08, n));
                      const color =
                        n > 0.7 ? `oklch(0.65 0.22 22 / ${alpha})` :
                        n > 0.4 ? `oklch(0.68 0.19 245 / ${alpha})` :
                                  `oklch(0.78 0.14 210 / ${alpha})`;
                      return (
                        <td key={i} className="p-1">
                          <div
                            className="flex h-10 items-center justify-center rounded-md text-[11px] font-medium text-foreground"
                            style={{ background: color, border: "1px solid var(--border)" }}
                          >
                            {n.toFixed(2)}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
