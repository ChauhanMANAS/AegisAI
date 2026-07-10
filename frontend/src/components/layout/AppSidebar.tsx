import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Briefcase,
  ShieldAlert,
  Sparkles,
  FileText,
  BarChart3,
  ArrowLeftRight,
  Bell,
  Users,
  Settings,
  User,
  Command,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";

type NavItem = {
  title: string;
  url: string;
  icon: typeof LayoutDashboard;
  badge?: string;
};

const workspace: NavItem[] = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Portfolio", url: "/portfolio", icon: Briefcase },
  { title: "Risk Intelligence", url: "/risk", icon: ShieldAlert },
  { title: "AI Copilot", url: "/copilot", icon: Sparkles, badge: "Beta" },
  { title: "Document Intel", url: "/documents", icon: FileText },
];

const operations: NavItem[] = [
  { title: "Reports", url: "/reports", icon: BarChart3 },
  { title: "Transactions", url: "/transactions", icon: ArrowLeftRight },
  { title: "Alerts", url: "/alerts", icon: Bell, badge: "4" },
];

const admin: NavItem[] = [
  { title: "Admin", url: "/admin", icon: Users },
  { title: "Settings", url: "/settings", icon: Settings },
  { title: "Profile", url: "/profile", icon: User },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const currentPath = useRouterState({ select: (r) => r.location.pathname });
  const isActive = (u: string) => (u === "/" ? currentPath === "/" : currentPath.startsWith(u));

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center gap-2.5 px-2 py-2">
          <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-purple ring-1 ring-white/10 shadow-[0_4px_20px_-4px_var(--primary)]">
            <span className="text-sm font-bold text-primary-foreground">A</span>
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-emerald animate-pulse-dot" />
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="text-sm font-semibold tracking-tight text-sidebar-foreground">
                AegisAI
              </span>
              <span className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                Decision Intelligence
              </span>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className="scrollbar-thin">
        {[
          { label: "Workspace", items: workspace },
          { label: "Operations", items: operations },
          { label: "Administration", items: admin },
        ].map((group) => (
          <SidebarGroup key={group.label}>
            {!collapsed && (
              <SidebarGroupLabel className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground/70">
                {group.label}
              </SidebarGroupLabel>
            )}
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => {
                  const active = isActive(item.url);
                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        asChild
                        isActive={active}
                        tooltip={collapsed ? item.title : undefined}
                        className={
                          "group/item relative h-9 gap-2.5 rounded-md transition-all " +
                          (active
                            ? "bg-gradient-to-r from-primary/15 to-transparent text-foreground"
                            : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-foreground")
                        }
                      >
                        <Link to={item.url}>
                          {active && (
                            <span className="absolute left-0 top-1/2 h-5 w-[2px] -translate-y-1/2 rounded-r bg-primary shadow-[0_0_10px_var(--primary)]" />
                          )}
                          <item.icon
                            className={
                              "h-4 w-4 shrink-0 transition-colors " +
                              (active ? "text-primary" : "text-muted-foreground group-hover/item:text-foreground")
                            }
                          />
                          {!collapsed && <span className="truncate text-sm">{item.title}</span>}
                          {!collapsed && item.badge && (
                            <Badge
                              variant="secondary"
                              className="ml-auto h-4 rounded-sm border-0 bg-primary/15 px-1.5 text-[10px] font-medium text-primary"
                            >
                              {item.badge}
                            </Badge>
                          )}
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border">
        {!collapsed ? (
          <div className="rounded-lg border border-border/60 bg-card/60 p-3">
            <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
              <Command className="h-3 w-3" />
              <span>Press</span>
              <kbd className="rounded border border-border bg-muted px-1.5 py-[1px] font-mono text-[10px] text-foreground">
                ⌘K
              </kbd>
              <span>to search</span>
            </div>
          </div>
        ) : (
          <div className="flex justify-center py-1">
            <Command className="h-4 w-4 text-muted-foreground" />
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
