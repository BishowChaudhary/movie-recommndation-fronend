import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import {
  Building2,
  Clapperboard,
  FileCheck2,
  Gauge,
  Lock,
  LogOut,
  Megaphone,
  Menu,
  Popcorn,
  ScreenShare,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useHallerAuth } from "@/contexts/HallerAuthContext";
import { hallerAPI } from "@/services/api";
import { ThemeToggle } from "@/components/ThemeToggle";

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  /** Requires an APPROVED application to use. */
  requiresApproval?: boolean;
}

const NAV: NavItem[] = [
  { label: "Overview", href: "/haller", icon: <Gauge className="h-4 w-4" /> },
  { label: "Application", href: "/haller/application", icon: <FileCheck2 className="h-4 w-4" /> },
  { label: "My Halls", href: "/haller/halls", icon: <Building2 className="h-4 w-4" /> },
  { label: "Screens", href: "/haller/screens", icon: <ScreenShare className="h-4 w-4" />, requiresApproval: true },
  { label: "Movie Shows", href: "/haller/shows", icon: <Clapperboard className="h-4 w-4" />, requiresApproval: true },
  { label: "Advertisements", href: "/haller/advertisements", icon: <Megaphone className="h-4 w-4" />, requiresApproval: true },
];

function isActive(location: string, href: string) {
  return href === "/haller" ? location === "/haller" : location.startsWith(href);
}

export function HallerLayout({
  children,
  title,
  subtitle,
  actions,
}: {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  actions?: React.ReactNode;
}) {
  const { haller, logout } = useHallerAuth();
  const [, setLocation] = useLocation();
  const [location] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const { data: dashboard } = useQuery({
    queryKey: ["haller-dashboard"],
    queryFn: hallerAPI.dashboard,
    enabled: Boolean(haller),
  });
  const isApproved = dashboard?.application_status === "APPROVED";

  const handleLogout = async () => {
    await logout();
    setLocation("/haller/login");
  };

  const Sidebar = (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-30 flex w-64 flex-col border-r bg-card transition-transform duration-200 lg:relative lg:translate-x-0",
        sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
      )}
    >
      {/* Brand */}
      <div className="flex h-16 items-center gap-3 border-b px-5">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/60 text-primary-foreground">
          <Popcorn className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold">MuvMandu</p>
          <p className="truncate text-xs text-muted-foreground">Hall Owner</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {NAV.map((item) => {
          const active = isActive(location, item.href);
          const locked = item.requiresApproval && !isApproved;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                active
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
              title={locked ? "Unlocks after admin approval" : undefined}
            >
              {item.icon}
              <span className="flex-1">{item.label}</span>
              {locked && <Lock className="h-3.5 w-3.5 opacity-70" />}
            </Link>
          );
        })}
      </nav>

      {/* Owner + logout */}
      <div className="border-t p-3">
        <div className="mb-2 rounded-lg bg-muted px-3 py-2">
          <p className="truncate text-xs font-medium">{haller?.name}</p>
          <p className="truncate text-xs text-muted-foreground">{haller?.email}</p>
        </div>
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </div>
    </aside>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground">
      {sidebarOpen && (
        <div className="fixed inset-0 z-20 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}
      {Sidebar}

      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="flex h-16 items-center gap-4 border-b bg-card/60 px-5 backdrop-blur">
          <button className="text-muted-foreground hover:text-foreground lg:hidden" onClick={() => setSidebarOpen(true)}>
            <Menu className="h-5 w-5" />
          </button>
          <div className="min-w-0 flex-1">
            {title && <h1 className="truncate font-serif text-xl font-bold">{title}</h1>}
            {subtitle && <p className="truncate text-xs text-muted-foreground">{subtitle}</p>}
          </div>
          <ThemeToggle />
          {actions}
        </header>

        <main className="flex-1 overflow-y-auto p-5 md:p-8">{children}</main>
      </div>
    </div>
  );
}
