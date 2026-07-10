import { Link, useRouterState } from "@tanstack/react-router";
import { Search, Bell, ChevronRight, Activity, Sparkles, Moon } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const routeTitles: Record<string, string> = {
  "/": "Dashboard",
  "/portfolio": "Portfolio",
  "/risk": "Risk Intelligence",
  "/copilot": "AI Copilot",
  "/documents": "Document Intelligence",
  "/reports": "Reports",
  "/transactions": "Transactions",
  "/alerts": "Alerts",
  "/admin": "Admin",
  "/settings": "Settings",
  "/profile": "Profile",
};

export function TopNavbar() {
  const pathname = useRouterState({ select: (r) => r.location.pathname });
  const title = routeTitles[pathname] ?? "AegisAI";

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border/70 bg-background/70 px-4 backdrop-blur-xl">
      <SidebarTrigger className="h-8 w-8 text-muted-foreground hover:text-foreground" />
      <Separator orientation="vertical" className="h-5" />

      {/* Breadcrumb */}
      <nav className="hidden items-center gap-1.5 text-sm md:flex">
        <Link to="/" className="text-muted-foreground transition-colors hover:text-foreground">
          AegisAI
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/60" />
        <span className="font-medium text-foreground">{title}</span>
      </nav>

      {/* Search */}
      <div className="relative ml-auto w-full max-w-sm">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search assets, reports, insights…"
          className="h-9 rounded-md border-border/70 bg-card/60 pl-9 pr-14 text-sm placeholder:text-muted-foreground/70 focus-visible:ring-1 focus-visible:ring-primary/60"
        />
        <kbd className="pointer-events-none absolute right-2 top-1/2 hidden -translate-y-1/2 rounded border border-border bg-muted px-1.5 py-[1px] font-mono text-[10px] text-muted-foreground md:inline">
          ⌘K
        </kbd>
      </div>

      {/* Status pills */}
      <div className="hidden items-center gap-2 lg:flex">
        <Badge
          variant="secondary"
          className="h-7 gap-1.5 rounded-full border border-emerald/25 bg-emerald/10 px-2.5 text-[11px] font-medium text-emerald"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald" />
          </span>
          Markets Open
        </Badge>
        <Badge
          variant="secondary"
          className="h-7 gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-2.5 text-[11px] font-medium text-primary"
        >
          <Sparkles className="h-3 w-3" />
          AI Online
        </Badge>
        <Badge
          variant="secondary"
          className="h-7 gap-1.5 rounded-full border border-border bg-card/60 px-2.5 text-[11px] font-medium text-foreground"
        >
          <Activity className="h-3 w-3 text-cyan" />
          S&amp;P 5,842.14
          <span className="text-emerald">+0.72%</span>
        </Badge>
      </div>

      <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
        <Moon className="h-4 w-4" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className="relative h-8 w-8 text-muted-foreground hover:text-foreground"
      >
        <Bell className="h-4 w-4" />
        <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-destructive" />
      </Button>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="ml-1 flex items-center gap-2 rounded-full border border-border/60 bg-card/60 py-1 pl-1 pr-3 text-sm transition-colors hover:bg-card">
            <Avatar className="h-6 w-6">
              <AvatarFallback className="bg-gradient-to-br from-primary to-purple text-[10px] font-semibold text-primary-foreground">
                EC
              </AvatarFallback>
            </Avatar>
            <span className="hidden text-xs font-medium text-foreground md:inline">Elena Costa</span>
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel>
            <div className="flex flex-col">
              <span className="text-sm font-medium">Elena Costa</span>
              <span className="text-xs text-muted-foreground">elena.costa@aegis.ai</span>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link to="/profile">Profile</Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link to="/settings">Settings</Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Sign out</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
