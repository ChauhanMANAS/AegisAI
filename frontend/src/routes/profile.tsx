import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/layout/AppShell";
import { Award, FileText, Shield, Sparkles } from "lucide-react";
import { fmtCurrency, portfolioValue } from "@/lib/mockData";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile · AegisAI" },
      { name: "description", content: "Your profile, generated reports, and recent activity on AegisAI." },
    ],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  const stats = [
    { label: "AUM Managed", value: fmtCurrency(portfolioValue), icon: Award },
    { label: "Reports Generated", value: "184", icon: FileText },
    { label: "AI Sessions", value: "1,428", icon: Sparkles },
    { label: "Compliance Score", value: "A+", icon: Shield },
  ];
  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-5 py-6 lg:px-8 lg:py-8">
        {/* Hero */}
        <div className="relative overflow-hidden rounded-2xl border border-border/70 bg-card/60 p-6 shadow-[var(--shadow-card)]">
          <div className="pointer-events-none absolute inset-x-0 -top-24 h-64 bg-radial-glow" />
          <div className="relative flex flex-wrap items-center gap-5">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-purple text-2xl font-semibold text-primary-foreground shadow-[var(--shadow-glow)]">
              EC
            </div>
            <div>
              <h1 className="text-3xl font-semibold tracking-tight">Elena Costa</h1>
              <p className="mt-1 text-sm text-muted-foreground">Head of Portfolio Strategy · elena.costa@aegis.ai</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {["Admin", "Portfolio Manager", "AI Power User"].map((b) => (
                  <span key={b} className="rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">{b}</span>
                ))}
              </div>
            </div>
            <div className="ml-auto flex flex-col items-end gap-1">
              <div className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Member since</div>
              <div className="text-sm font-medium">February 2024</div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-xl border border-border/70 bg-card/60 p-4 shadow-[var(--shadow-card)]">
              <div className="flex items-center gap-2">
                <s.icon className="h-4 w-4 text-primary" />
                <span className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{s.label}</span>
              </div>
              <div className="mt-2 text-xl font-semibold tabular-nums">{s.value}</div>
            </div>
          ))}
        </div>

        {/* Activity + reports */}
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <section className="rounded-xl border border-border/70 bg-card/60 p-5 shadow-[var(--shadow-card)]">
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">Recent Activity</h2>
            <ol className="mt-3 space-y-4 border-l border-border/70 pl-5">
              {[
                { t: "10:24", d: "Approved Q3 rebalance proposal from Copilot" },
                { t: "09:12", d: "Generated Weekly Portfolio Report" },
                { t: "Yesterday", d: "Added META to watchlist" },
                { t: "2d ago", d: "Rotated production API key" },
                { t: "3d ago", d: "Reviewed compliance audit Q2" },
              ].map((e, i) => (
                <li key={i} className="relative">
                  <span className="absolute -left-[26px] top-1.5 h-2 w-2 rounded-full bg-primary ring-4 ring-primary/20" />
                  <div className="text-xs text-muted-foreground">{e.t}</div>
                  <div className="text-sm text-foreground">{e.d}</div>
                </li>
              ))}
            </ol>
          </section>

          <section className="rounded-xl border border-border/70 bg-card/60 p-5 shadow-[var(--shadow-card)]">
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">Generated Reports</h2>
            <ul className="mt-3 divide-y divide-border/60">
              {["Weekly Portfolio Report · Wk 27", "Risk Attribution · June 2026", "Compliance Audit · Q2 2026", "Client IPS Draft · v3"].map((r) => (
                <li key={r} className="flex items-center gap-3 py-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background/60 text-primary">
                    <FileText className="h-4 w-4" />
                  </div>
                  <span className="flex-1 text-sm">{r}</span>
                  <button className="text-xs text-primary hover:underline">Download</button>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </AppShell>
  );
}
