import { createFileRoute } from "@tanstack/react-router";
import { FileText, Download, Eye, Plus } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { reports } from "@/lib/mockData";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/reports")({
  head: () => ({
    meta: [
      { title: "Reports · AegisAI" },
      { name: "description", content: "Executive reports and AI-generated portfolio briefings with one-click export." },
    ],
  }),
  component: ReportsPage,
});

function ReportsPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-[1600px] px-5 py-6 lg:px-8 lg:py-8">
        <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">Executive</div>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight">Reports</h1>
            <p className="mt-1 text-sm text-muted-foreground">Auto-generated briefs, compliance packs, and quarterly reviews.</p>
          </div>
          <button className="inline-flex h-9 items-center gap-2 rounded-md border border-primary/30 bg-gradient-to-b from-primary/15 to-primary/5 px-3 text-xs font-medium text-primary">
            <Plus className="h-3.5 w-3.5" /> Generate report
          </button>
        </header>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {reports.map((r) => (
            <article key={r.name} className="group relative overflow-hidden rounded-xl border border-border/70 bg-card/60 p-5 shadow-[var(--shadow-card)] transition-all hover:border-primary/40 hover:shadow-[var(--shadow-elevated)]">
              <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/20 blur-3xl opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="relative flex items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background/60 text-primary">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold text-foreground">{r.name}</div>
                  <div className="mt-0.5 text-xs text-muted-foreground">{r.period}</div>
                </div>
                <span className={cn(
                  "rounded-full border px-2 py-0.5 text-[10px] font-medium",
                  r.status === "Ready" && "border-emerald/40 bg-emerald/10 text-emerald",
                  r.status === "Draft" && "border-warning/40 bg-warning/10 text-warning",
                )}>
                  {r.status}
                </span>
              </div>

              {/* Fake preview */}
              <div className="relative mt-4 h-40 overflow-hidden rounded-lg border border-border/50 bg-gradient-to-br from-background/80 to-card/80 p-4">
                <div className="space-y-1.5">
                  <div className="h-2.5 w-1/2 rounded bg-muted" />
                  <div className="h-2 w-3/4 rounded bg-muted/60" />
                  <div className="h-2 w-2/3 rounded bg-muted/60" />
                </div>
                <div className="mt-3 grid grid-cols-3 gap-1.5">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="h-8 rounded bg-primary/10 border border-primary/20" />
                  ))}
                </div>
                <div className="mt-3 flex items-end gap-1 h-10">
                  {[40, 60, 30, 80, 55, 70, 45, 90, 65].map((h, i) => (
                    <div key={i} className="w-1.5 rounded-t bg-gradient-to-t from-primary to-cyan" style={{ height: `${h}%` }} />
                  ))}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <span className="text-[11px] text-muted-foreground">Created {r.created}</span>
                <div className="flex items-center gap-1.5">
                  <button className="inline-flex items-center gap-1 rounded-md border border-border bg-background/40 px-2 py-1 text-[11px] hover:bg-card">
                    <Eye className="h-3 w-3" /> Preview
                  </button>
                  <button className="inline-flex items-center gap-1 rounded-md border border-primary/40 bg-primary/10 px-2 py-1 text-[11px] text-primary hover:bg-primary/15">
                    <Download className="h-3 w-3" /> PDF
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
