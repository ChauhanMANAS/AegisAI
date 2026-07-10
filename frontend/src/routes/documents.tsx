import { createFileRoute } from "@tanstack/react-router";
import { Upload, FileText, FileSpreadsheet, FileType, Sparkles, MessageSquare, Table, ChevronRight } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { documents } from "@/lib/mockData";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/documents")({
  head: () => ({
    meta: [
      { title: "Document Intelligence · AegisAI" },
      { name: "description", content: "Upload PDFs, CSVs, and Excel files. AegisAI extracts tables, summaries, and lets you ask questions." },
    ],
  }),
  component: DocumentsPage,
});

const iconMap: Record<string, typeof FileText> = {
  PDF: FileText,
  CSV: FileSpreadsheet,
  DOCX: FileType,
  XLSX: FileSpreadsheet,
};

function DocumentsPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-[1600px] px-5 py-6 lg:px-8 lg:py-8">
        <header className="mb-6">
          <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">Ingestion</div>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">Document Intelligence</h1>
          <p className="mt-1 text-sm text-muted-foreground">Extract tables, summarize research, and query documents with natural language.</p>
        </header>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_360px]">
          {/* Upload zone */}
          <div className="rounded-xl border border-dashed border-border-strong bg-card/40 p-10 text-center transition-colors hover:border-primary/50 hover:bg-primary/[0.03]">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/30">
              <Upload className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-lg font-semibold text-foreground">Drop files to analyze</h2>
            <p className="mt-1 text-sm text-muted-foreground">PDF · CSV · XLSX · DOCX · up to 100MB</p>
            <button className="mt-4 inline-flex h-9 items-center gap-2 rounded-md border border-primary/30 bg-primary/10 px-4 text-xs font-medium text-primary hover:bg-primary/15">
              Browse files
            </button>

            <div className="mx-auto mt-6 max-w-md rounded-lg border border-border/70 bg-background/60 p-3 text-left">
              <div className="flex items-center gap-2 text-xs">
                <FileText className="h-4 w-4 text-primary" />
                <span className="font-medium text-foreground">Q3-2026-Market-Outlook.pdf</span>
                <span className="ml-auto text-muted-foreground">4.2 MB</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-primary to-cyan animate-shimmer" />
              </div>
              <div className="mt-1 text-[10px] text-muted-foreground">Uploading · 68% · analyzing structure</div>
            </div>
          </div>

          {/* AI actions */}
          <div className="rounded-xl border border-border/70 bg-card/60 p-5 shadow-[var(--shadow-card)]">
            <div className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">What you can ask</div>
            <ul className="mt-3 space-y-2">
              {[
                { icon: Sparkles, text: "Summarize this document" },
                { icon: Table, text: "Extract all tables into CSV" },
                { icon: MessageSquare, text: "Ask a follow-up question" },
              ].map((a, i) => (
                <li key={i} className="flex items-center gap-3 rounded-lg border border-border/50 bg-background/40 p-3 text-sm">
                  <a.icon className="h-4 w-4 text-primary" />
                  <span>{a.text}</span>
                  <ChevronRight className="ml-auto h-4 w-4 text-muted-foreground" />
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Document cards */}
        <div className="mt-6">
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">Recent documents</h2>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {documents.map((d) => {
              const Icon = iconMap[d.type] ?? FileText;
              return (
                <div key={d.name} className="group relative overflow-hidden rounded-xl border border-border/70 bg-card/60 p-4 shadow-[var(--shadow-card)] transition-all hover:border-primary/40 hover:shadow-[var(--shadow-elevated)]">
                  <div className="flex items-start gap-3">
                    <div className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-lg border",
                      d.type === "PDF" && "border-destructive/40 bg-destructive/10 text-destructive",
                      d.type === "CSV" && "border-emerald/40 bg-emerald/10 text-emerald",
                      d.type === "DOCX" && "border-cyan/40 bg-cyan/10 text-cyan",
                    )}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-medium text-foreground">{d.name}</div>
                      <div className="mt-0.5 text-[11px] text-muted-foreground">
                        {d.size} · {d.pages} pages · {d.uploaded}
                      </div>
                    </div>
                    <span className={cn(
                      "rounded-full border px-2 py-0.5 text-[10px] font-medium",
                      d.status === "Analyzed" && "border-emerald/40 bg-emerald/10 text-emerald",
                      d.status === "Pending" && "border-warning/40 bg-warning/10 text-warning",
                    )}>
                      {d.status}
                    </span>
                  </div>
                  <div className="mt-3 rounded-lg border border-border/50 bg-background/40 p-3 text-xs text-muted-foreground">
                    <span className="text-[10px] uppercase tracking-[0.14em] text-primary">AI summary</span>
                    <p className="mt-1 line-clamp-2 text-foreground/80">
                      Key highlights include revised guidance, margin expansion of 240bps, and updated capex plan for H2. Risks flagged around FX exposure.
                    </p>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <button className="flex-1 rounded-md border border-border bg-background/40 px-3 py-1.5 text-[11px] font-medium hover:bg-card">Open</button>
                    <button className="flex-1 rounded-md border border-primary/40 bg-primary/10 px-3 py-1.5 text-[11px] font-medium text-primary hover:bg-primary/15">Ask</button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
