import { createFileRoute } from "@tanstack/react-router";
import {
  Activity,
  DollarSign,
  Gauge,
  Percent,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";

import { AppShell } from "@/components/layout/AppShell";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { PerformanceChart } from "@/components/dashboard/PerformanceChart";
import { AllocationDonut } from "@/components/dashboard/AllocationDonut";
import { SectorBar } from "@/components/dashboard/SectorBar";
import { RightRail } from "@/components/dashboard/RightRail";
import {
  portfolioValue,
  dayGain,
  totalReturnPct,
  holdings,
} from "@/lib/mockData";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard · AegisAI Decision Intelligence" },
      {
        name: "description",
        content:
          "Executive dashboard for portfolio intelligence, risk analytics, and AI decision support — AegisAI.",
      },
      { property: "og:title", content: "AegisAI — Enterprise Decision Intelligence" },
      { property: "og:description", content: "Portfolio intelligence, risk analytics, and AI-first executive reporting." },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const spark = holdings[0].spark;
  const dayGainPct = (dayGain / portfolioValue) * 100;

  return (
    <AppShell>
      <div className="mx-auto max-w-[1600px] px-5 py-6 lg:px-8 lg:py-8">
        {/* Header */}
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              <span className="h-1 w-6 rounded-full bg-gradient-to-r from-primary to-purple" />
              Executive Overview · Live
            </div>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
              Good morning, <span className="text-gradient-brand">Elena</span>.
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Markets are trading firm. Portfolio outperforming benchmark by 14bps YTD.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button className="inline-flex h-9 items-center gap-2 rounded-md border border-border/70 bg-card/60 px-3 text-xs font-medium text-foreground transition-colors hover:bg-card">
              <Activity className="h-3.5 w-3.5 text-cyan" /> Live view
            </button>
            <button className="inline-flex h-9 items-center gap-2 rounded-md border border-primary/30 bg-gradient-to-b from-primary/15 to-primary/5 px-3 text-xs font-medium text-primary shadow-[0_4px_20px_-8px_var(--primary)] transition-transform hover:-translate-y-px">
              <Sparkles className="h-3.5 w-3.5" /> Generate Brief
            </button>
          </div>
        </div>

        {/* KPI grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <KpiCard
            label="Portfolio Value"
            value={portfolioValue}
            prefix="$"
            changePct={dayGainPct}
            hint="today"
            icon={DollarSign}
            accent="primary"
            spark={spark}
          />
          <KpiCard
            label="Today's Gain"
            value={dayGain}
            prefix="$"
            decimals={0}
            changePct={dayGainPct}
            hint="unrealized"
            icon={TrendingUp}
            accent="emerald"
            spark={[40, 42, 44, 41, 45, 48, 50, 52, 55, 58, 60, 62, 65, 68, 70]}
          />
          <KpiCard
            label="Overall Return"
            value={totalReturnPct}
            suffix="%"
            decimals={2}
            changePct={2.14}
            hint="vs. cost basis"
            icon={Percent}
            accent="cyan"
            spark={[10, 14, 12, 18, 22, 26, 30, 28, 34, 38, 42, 46, 44, 48, 52]}
          />
          <KpiCard
            label="Risk Score"
            value={38}
            suffix=" / 100"
            changePct={-1.2}
            hint="low volatility"
            icon={Gauge}
            accent="warning"
            spark={[60, 58, 56, 55, 54, 52, 50, 48, 46, 44, 42, 40, 39, 38, 38]}
          />
          <KpiCard
            label="Portfolio Health"
            value={92}
            suffix="%"
            changePct={0.4}
            hint="stable"
            icon={ShieldCheck}
            accent="emerald"
            spark={[70, 72, 74, 76, 78, 80, 82, 84, 86, 88, 90, 91, 92, 92, 92]}
          />
          <KpiCard
            label="Diversification"
            value={78}
            suffix=" / 100"
            changePct={1.1}
            hint="6 asset classes"
            icon={Target}
            accent="purple"
            spark={[50, 54, 56, 58, 60, 62, 64, 66, 68, 70, 72, 74, 76, 77, 78]}
          />
          <KpiCard
            label="AI Confidence"
            value={87}
            suffix="%"
            changePct={2.4}
            hint="high signal"
            icon={Sparkles}
            accent="primary"
            spark={[60, 62, 65, 68, 70, 72, 74, 76, 78, 80, 82, 84, 85, 86, 87]}
          />
          <KpiCard
            label="Market Sentiment"
            value={64}
            suffix=" bull"
            changePct={3.2}
            hint="fear & greed"
            icon={Activity}
            accent="cyan"
            spark={[40, 42, 46, 50, 52, 54, 56, 58, 60, 61, 62, 63, 64, 64, 64]}
          />
        </div>

        {/* Main analytics + right rail */}
        <div className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_360px]">
          <div className="flex flex-col gap-4">
            <PerformanceChart />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <AllocationDonut />
              <SectorBar />
            </div>
          </div>
          <RightRail />
        </div>
      </div>
    </AppShell>
  );
}
