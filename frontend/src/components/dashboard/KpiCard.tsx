import { useEffect, useState } from "react";
import { ArrowUpRight, ArrowDownRight, type LucideIcon } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import { cn } from "@/lib/utils";

type Props = {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  changePct?: number;
  hint?: string;
  spark?: number[];
  icon?: LucideIcon;
  accent?: "primary" | "cyan" | "purple" | "emerald" | "warning";
};

const accentMap = {
  primary: "text-primary",
  cyan: "text-cyan",
  purple: "text-purple",
  emerald: "text-emerald",
  warning: "text-warning",
} as const;

function useCountUp(target: number, duration = 900) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const from = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      // easeOutCubic
      const e = 1 - Math.pow(1 - p, 3);
      setV(from + (target - from) * e);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return v;
}

export function KpiCard({
  label,
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  changePct,
  hint,
  spark,
  icon: Icon,
  accent = "primary",
}: Props) {
  const animated = useCountUp(value);
  const positive = (changePct ?? 0) >= 0;

  return (
    <div className="group relative overflow-hidden rounded-xl border border-border/70 bg-card/60 p-5 shadow-[var(--shadow-card)] transition-all duration-300 hover:border-border-strong hover:shadow-[var(--shadow-elevated)]">
      <div className="pointer-events-none absolute inset-x-0 -top-24 h-40 bg-gradient-to-b from-primary/[0.08] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="relative flex items-start justify-between">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            {Icon && (
              <div
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-md border border-border/60 bg-background/60",
                  accentMap[accent],
                )}
              >
                <Icon className="h-3.5 w-3.5" />
              </div>
            )}
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
              {label}
            </span>
          </div>
          <div className="mt-3 flex items-baseline gap-1.5">
            <span className="text-2xl font-semibold tracking-tight text-foreground tabular-nums">
              {prefix}
              {animated.toLocaleString("en-US", {
                minimumFractionDigits: decimals,
                maximumFractionDigits: decimals,
              })}
              {suffix}
            </span>
          </div>
          {(changePct !== undefined || hint) && (
            <div className="mt-1.5 flex items-center gap-2 text-xs">
              {changePct !== undefined && (
                <span
                  className={cn(
                    "inline-flex items-center gap-0.5 font-medium tabular-nums",
                    positive ? "text-emerald" : "text-destructive",
                  )}
                >
                  {positive ? (
                    <ArrowUpRight className="h-3 w-3" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3" />
                  )}
                  {positive ? "+" : ""}
                  {changePct.toFixed(2)}%
                </span>
              )}
              {hint && <span className="text-muted-foreground">{hint}</span>}
            </div>
          )}
        </div>
      </div>

      {spark && spark.length > 0 && (
        <div className="pointer-events-none -mx-2 -mb-2 mt-3 h-14 opacity-90">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={spark.map((v, i) => ({ i, v }))}>
              <defs>
                <linearGradient id={`sp-${label}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={positive ? "var(--emerald)" : "var(--destructive)"} stopOpacity={0.35} />
                  <stop offset="100%" stopColor={positive ? "var(--emerald)" : "var(--destructive)"} stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area
                type="monotone"
                dataKey="v"
                stroke={positive ? "var(--emerald)" : "var(--destructive)"}
                strokeWidth={1.75}
                fill={`url(#sp-${label})`}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
