import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { User, Shield, KeyRound, Palette, Bell, Sliders, Plug } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings · AegisAI" },
      { name: "description", content: "Manage profile, security, API keys, theme, notifications, preferences, and integrations." },
    ],
  }),
  component: SettingsPage,
});

const tabs = [
  { id: "profile", label: "Profile", icon: User },
  { id: "security", label: "Security", icon: Shield },
  { id: "keys", label: "API Keys", icon: KeyRound },
  { id: "theme", label: "Theme", icon: Palette },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "prefs", label: "Preferences", icon: Sliders },
  { id: "integrations", label: "Integrations", icon: Plug },
];

function SettingsPage() {
  const [tab, setTab] = useState("profile");
  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-5 py-6 lg:px-8 lg:py-8">
        <header className="mb-6">
          <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">Workspace</div>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">Settings</h1>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[220px_minmax(0,1fr)]">
          <nav className="space-y-1">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={cn(
                  "flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-sm transition-colors",
                  tab === t.id
                    ? "bg-primary/15 text-primary"
                    : "text-muted-foreground hover:bg-card hover:text-foreground",
                )}
              >
                <t.icon className="h-4 w-4" />
                {t.label}
              </button>
            ))}
          </nav>

          <div className="space-y-4">
            {tab === "profile" && (
              <Card title="Profile" desc="Personal info visible to teammates.">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <Field label="Full name" defaultValue="Elena Costa" />
                  <Field label="Email" defaultValue="elena.costa@aegis.ai" />
                  <Field label="Title" defaultValue="Head of Portfolio Strategy" />
                  <Field label="Timezone" defaultValue="America/New_York" />
                </div>
                <div className="mt-4 flex justify-end gap-2">
                  <Button variant="outline" className="border-border/70 bg-background/40">Cancel</Button>
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Save changes</Button>
                </div>
              </Card>
            )}

            {tab === "keys" && (
              <Card title="API Keys" desc="Programmatic access to the AegisAI platform.">
                <div className="space-y-2">
                  {[
                    { name: "Production", key: "aegis_live_1a2b••••••••7h8i", created: "Jan 12, 2026" },
                    { name: "Staging", key: "aegis_test_9d8c••••••••2z1x", created: "Feb 4, 2026" },
                  ].map((k) => (
                    <div key={k.name} className="flex items-center gap-3 rounded-lg border border-border/60 bg-background/30 p-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background/60 text-primary">
                        <KeyRound className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-medium">{k.name}</div>
                        <div className="font-mono text-[11px] text-muted-foreground">{k.key}</div>
                      </div>
                      <span className="text-[10px] text-muted-foreground">{k.created}</span>
                      <Button size="sm" variant="outline" className="h-7 border-border bg-background/40">Rotate</Button>
                    </div>
                  ))}
                </div>
                <Button className="mt-3 bg-primary text-primary-foreground hover:bg-primary/90">+ Generate new key</Button>
              </Card>
            )}

            {tab === "notifications" && (
              <Card title="Notifications" desc="Choose when we contact you.">
                {[
                  { k: "Risk alerts", d: "Notify me when VaR is breached." },
                  { k: "Market events", d: "Big moves in my holdings." },
                  { k: "AI insights", d: "Weekly summary of AI recommendations." },
                  { k: "Product updates", d: "New features and improvements." },
                ].map((row, i) => (
                  <div key={row.k} className={cn("flex items-center justify-between py-3", i > 0 && "border-t border-border/50")}>
                    <div>
                      <div className="text-sm font-medium">{row.k}</div>
                      <div className="text-xs text-muted-foreground">{row.d}</div>
                    </div>
                    <Switch defaultChecked={i < 3} />
                  </div>
                ))}
              </Card>
            )}

            {(tab === "security" || tab === "theme" || tab === "prefs" || tab === "integrations") && (
              <Card title={tabs.find((t) => t.id === tab)!.label} desc="Configuration for this section.">
                <div className="rounded-lg border border-dashed border-border/60 bg-background/30 p-8 text-center text-sm text-muted-foreground">
                  Fully configurable panel — additional controls appear here.
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function Card({ title, desc, children }: { title: string; desc?: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border border-border/70 bg-card/60 p-5 shadow-[var(--shadow-card)]">
      <h2 className="text-base font-semibold">{title}</h2>
      {desc && <p className="mt-0.5 text-xs text-muted-foreground">{desc}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Field({ label, defaultValue }: { label: string; defaultValue?: string }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs text-muted-foreground">{label}</Label>
      <Input defaultValue={defaultValue} className="h-9 border-border/70 bg-background/60" />
    </div>
  );
}
