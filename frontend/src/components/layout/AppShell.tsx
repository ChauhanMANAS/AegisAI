import type { ReactNode } from "react";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "./AppSidebar";
import { TopNavbar } from "./TopNavbar";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider defaultOpen>
      <div className="flex min-h-screen w-full bg-background text-foreground">
        <AppSidebar />
        <SidebarInset className="min-w-0 flex-1 bg-transparent">
          <TopNavbar />
          <main className="relative flex-1 overflow-x-hidden">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-radial-glow" />
            <div className="relative">{children}</div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
