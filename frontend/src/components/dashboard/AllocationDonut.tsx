import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { allocation } from "@/lib/mockData";

export function AllocationDonut() {
  return (
    <div className="rounded-xl border border-border/70 bg-card/60 p-5 shadow-[var(--shadow-card)]">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
            Asset Allocation
          </div>
          <div className="mt-1 text-sm text-foreground">6 asset classes</div>
        </div>
        <span className="rounded-full border border-primary/25 bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
          Balanced
        </span>
      </div>

      <div className="relative mt-3 h-56">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={allocation}
              dataKey="value"
              nameKey="name"
              innerRadius={62}
              outerRadius={92}
              paddingAngle={2}
              strokeWidth={0}
            >
              {allocation.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                background: "var(--popover)",
                border: "1px solid var(--border)",
                borderRadius: 8,
                fontSize: 12,
              }}
              formatter={(v: number, n) => [`${v}%`, n]}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Diversification</span>
          <span className="text-2xl font-semibold text-foreground">78</span>
          <span className="text-[10px] text-emerald">Healthy</span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
        {allocation.map((a) => (
          <div key={a.name} className="flex items-center justify-between gap-2 rounded-md border border-border/50 bg-background/30 px-2.5 py-1.5">
            <div className="flex items-center gap-2 min-w-0">
              <span className="h-2 w-2 rounded-sm" style={{ background: a.color }} />
              <span className="truncate text-muted-foreground">{a.name}</span>
            </div>
            <span className="font-medium tabular-nums text-foreground">{a.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
