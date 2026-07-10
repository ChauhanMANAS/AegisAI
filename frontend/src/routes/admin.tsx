import { createFileRoute } from "@tanstack/react-router";
import { Users2, HardDrive, Activity, Sparkles } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";
import { AppShell } from "@/components/layout/AppShell";
import { users } from "@/lib/mockData";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin · AegisAI" },
      { name: "description", content: "Users, system usage, storage, API calls, and audit logs." },
    ],
  }),
  component: AdminPage,
});

const usage = Array.from({ length: 30 }, (_, i) => ({
  day: i,
  api: 400 + Math.round(Math.abs(Math.sin(i * 0.4)) * 350),
  ai: 120 + Math.round(Math.abs(Math.cos(i * 0.35)) * 180),
}));

function AdminPage() {
  const kpis = [
    { icon: Users2, label: "Active Users", value: "1,284", delta: "+4.2%", tone: "primary" },
    { icon: Activity, label: "API Calls (24h)", value: "482,190", delta: "+12.8%", tone: "cyan" },
    { icon: Sparkles, label: "AI Requests (24h)", value: "38,412", delta: "+18.4%", tone: "purple" },
    { icon: HardDrive, label: "Storage", value: "3.2 TB", delta: "68% used", tone: "emerald" },
  ];
  return (
    <AppShell>
      <div className="mx-auto max-w-[1600px] px-5 py-6 lg:px-8 lg:py-8">
        <header className="mb-6">
          <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">Enterprise</div>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">Admin</h1>
          <p className="mt-1 text-sm text-muted-foreground">Team, quotas, and platform activity.</p>
        </header>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((k) => (
            <div key={k.label} className="rounded-xl border border-border/70 bg-card/60 p-5 shadow-[var(--shadow-card)]">
              <div className="flex items-center justify-between">
                <div className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-md border",
                  k.tone === "primary" && "border-primary/40 bg-primary/10 text-primary",
                  k.tone === "cyan" && "border-cyan/40 bg-cyan/10 text-cyan",
                  k.tone === "purple" && "border-purple/40 bg-purple/10 text-purple",
                  k.tone === "emerald" && "border-emerald/40 bg-emerald/10 text-emerald",
                )}>
                  <k.icon className="h-4 w-4" />
                </div>
                <span className="text-[10px] text-muted-foreground">{k.delta}</span>
              </div>
              <div className="mt-3 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{k.label}</div>
              <div className="mt-1 text-2xl font-semibold tabular-nums">{k.value}</div>
            </div>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_380px]">
          <div className="rounded-xl border border-border/70 bg-card/60 p-5 shadow-[var(--shadow-card)]">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Platform Usage</div>
                <div className="mt-1 text-sm text-foreground">API and AI calls · 30 days</div>
              </div>
              <div className="flex items-center gap-3 text-[11px]">
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-primary" /> API</span>
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-purple" /> AI</span>
              </div>
            </div>
            <div className="mt-4 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={usage} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                  <defs>
                    <linearGradient id="apiA" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="aiA" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--purple)" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="var(--purple)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="day" tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                  <Area type="monotone" dataKey="api" stroke="var(--primary)" strokeWidth={2} fill="url(#apiA)" />
                  <Area type="monotone" dataKey="ai" stroke="var(--purple)" strokeWidth={2} fill="url(#aiA)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-xl border border-border/70 bg-card/60 p-5 shadow-[var(--shadow-card)]">
            <div className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Audit Log</div>
            <ul className="mt-3 space-y-3 text-xs">
              {[
                { u: "elena.costa", act: "signed in from macOS Safari", t: "just now" },
                { u: "rohan.patel", act: "generated report Q2 Compliance", t: "12m ago" },
                { u: "system", act: "rotated API keys (prod-us-east)", t: "1h ago" },
                { u: "yuki.tanaka", act: "exported portfolio CSV", t: "2h ago" },
                { u: "sofia.alvarez", act: "invited marcus.reid to Compliance role", t: "3h ago" },
              ].map((l, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <div>
                    <span className="font-mono text-primary">{l.u}</span>{" "}
                    <span className="text-foreground">{l.act}</span>
                    <div className="text-[10px] text-muted-foreground">{l.t}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Users */}
        <div className="mt-4 rounded-xl border border-border/70 bg-card/60 shadow-[var(--shadow-card)]">
          <div className="border-b border-border/60 p-4">
            <div className="text-sm font-semibold">Team Members</div>
          </div>
          <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/60 text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                  <th className="px-4 py-3 text-left font-medium">Name</th>
                  <th className="px-4 py-3 text-left font-medium">Email</th>
                  <th className="px-4 py-3 text-left font-medium">Role</th>
                  <th className="px-4 py-3 text-left font-medium">Status</th>
                  <th className="px-4 py-3 text-right font-medium">Last Active</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.email} className="border-b border-border/40 hover:bg-primary/[0.04]">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-primary to-purple text-[10px] font-semibold text-primary-foreground">
                          {u.name.split(" ").map((s) => s[0]).join("")}
                        </div>
                        <span className="font-medium text-foreground">{u.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{u.email}</td>
                    <td className="px-4 py-3">
                      <span className="rounded-md border border-border bg-background/40 px-1.5 py-0.5 text-[10px] font-medium">{u.role}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={cn(
                        "rounded-full border px-2 py-0.5 text-[10px] font-medium",
                        u.status === "Active" ? "border-emerald/40 bg-emerald/10 text-emerald" : "border-warning/40 bg-warning/10 text-warning",
                      )}>{u.status}</span>
                    </td>
                    <td className="px-4 py-3 text-right text-xs text-muted-foreground">{u.last}</td>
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
