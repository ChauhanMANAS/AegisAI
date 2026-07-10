import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Line,
} from "recharts";
import { performanceSeries, fmtCurrency } from "@/lib/mockData";
import { cn } from "@/lib/utils";

const ranges = [
  { key: "1W", days: 7 },
  { key: "1M", days: 30 },
  { key: "3M", days: 90 },
  { key: "1Y", days: 250 },
];

export function PerformanceChart() {
  const [rangeKey, setRangeKey] = useState("3M");
  const days = ranges.find((r) => r.key === rangeKey)?.days ?? 90;
  const data = useMemo(() => performanceSeries(days), [days]);
  const first = data[0]?.value ?? 0;
  const last = data[data.length - 1]?.value ?? 0;
  const change = last - first;
  const changePct = (change / first) * 100;
  const positive = change >= 0;

  return (
    <div className="rounded-xl border border-border/70 bg-card/60 p-5 shadow-[var(--shadow-card)]">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
            Portfolio Performance
          </div>
          <div className="mt-1 flex items-baseline gap-3">
            <span className="text-2xl font-semibold tracking-tight tabular-nums">
              {fmtCurrency(last)}
            </span>
            <span
              className={cn(
                "text-sm font-medium tabular-nums",
                positive ? "text-emerald" : "text-destructive",
              )}
            >
              {positive ? "+" : ""}
              {fmtCurrency(change)} ({changePct.toFixed(2)}%)
            </span>
            <span className="text-xs text-muted-foreground">vs. S&amp;P 500</span>
          </div>
        </div>
        <div className="flex items-center gap-1 rounded-md border border-border/70 bg-background/40 p-1">
          {ranges.map((r) => (
            <button
              key={r.key}
              onClick={() => setRangeKey(r.key)}
              className={cn(
                "rounded px-2.5 py-1 text-xs font-medium transition-colors",
                r.key === rangeKey
                  ? "bg-primary/15 text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {r.key}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
            <defs>
              <linearGradient id="perfArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.35} />
                <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="date"
              tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              minTickGap={30}
              tickFormatter={(d) => new Date(d).toLocaleDateString("en", { month: "short", day: "numeric" })}
            />
            <YAxis
              tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              width={70}
              domain={["dataMin - 40000", "dataMax + 40000"]}
              tickFormatter={(v) => `$${(v / 1000000).toFixed(2)}M`}
            />
            <Tooltip
              contentStyle={{
                background: "var(--popover)",
                border: "1px solid var(--border)",
                borderRadius: 8,
                fontSize: 12,
              }}
              labelStyle={{ color: "var(--muted-foreground)" }}
              formatter={(v: number, name) => [fmtCurrency(v), name === "value" ? "Portfolio" : "Benchmark"]}
              labelFormatter={(l) => new Date(l).toLocaleDateString("en", { weekday: "short", month: "short", day: "numeric" })}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="var(--primary)"
              strokeWidth={2}
              fill="url(#perfArea)"
            />
            <Line
              type="monotone"
              dataKey="bench"
              stroke="var(--muted-foreground)"
              strokeWidth={1.25}
              strokeDasharray="4 4"
              dot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
