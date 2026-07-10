import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { sectors } from "@/lib/mockData";

const palette = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
  "var(--chart-6)",
  "var(--primary)",
];

export function SectorBar() {
  return (
    <div className="rounded-xl border border-border/70 bg-card/60 p-5 shadow-[var(--shadow-card)]">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
            Sector Breakdown
          </div>
          <div className="mt-1 text-sm text-foreground">Weight by GICS sector</div>
        </div>
        <span className="rounded-full border border-warning/25 bg-warning/10 px-2 py-0.5 text-[10px] font-medium text-warning">
          Tech overweight
        </span>
      </div>
      <div className="mt-4 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={sectors} layout="vertical" margin={{ top: 4, right: 40, left: 8, bottom: 0 }}>
            <XAxis type="number" hide domain={[0, 50]} />
            <YAxis
              type="category"
              dataKey="name"
              tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
              tickLine={false}
              axisLine={false}
              width={100}
            />
            <Tooltip
              cursor={{ fill: "var(--muted)", opacity: 0.3 }}
              contentStyle={{
                background: "var(--popover)",
                border: "1px solid var(--border)",
                borderRadius: 8,
                fontSize: 12,
              }}
              formatter={(v: number) => [`${v}%`, "Weight"]}
            />
            <Bar dataKey="value" radius={[4, 4, 4, 4]} barSize={16} label={{ position: "right", fill: "var(--muted-foreground)", fontSize: 11, formatter: (v: number) => `${v}%` }}>
              {sectors.map((_, i) => (
                <Cell key={i} fill={palette[i % palette.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
