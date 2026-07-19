import { useState } from "react";
import { Link, useLocation } from "wouter";
import {
  ChevronDown, ChevronRight, Film,
  Gauge, Loader2, LogOut, Megaphone, Menu,
  Shield, Theater, Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAdminAuth } from "@/contexts/AdminAuthContext";
import { ThemeToggle } from "@/components/ThemeToggle";

interface NavItem {
  label: string;
  href?: string;
  icon: React.ReactNode;
  children?: { label: string; href: string }[];
}

const NAV: NavItem[] = [
  { label: "Dashboard", href: "/movie-admin/dashboard", icon: <Gauge className="h-4 w-4" /> },
  {
    label: "Movies",
    icon: <Film className="h-4 w-4" />,
    children: [
      { label: "All Movies", href: "/movie-admin/movies" },
      { label: "Add Movie", href: "/movie-admin/movies/create" },
      { label: "Movie Types", href: "/movie-admin/movie-types" },
      { label: "Categories", href: "/movie-admin/categories" },
      { label: "Genres", href: "/movie-admin/genres" },
      { label: "Moods", href: "/movie-admin/moods" },
      { label: "Languages", href: "/movie-admin/languages" },
    ],
  },
  {
    label: "People",
    icon: <Users className="h-4 w-4" />,
    children: [
      { label: "Cast", href: "/movie-admin/cast" },
      { label: "Directors", href: "/movie-admin/directors" },
      { label: "Producers", href: "/movie-admin/producers" },
      { label: "Writers", href: "/movie-admin/writers" },
    ],
  },
  {
    label: "Haller Mgmt",
    icon: <Shield className="h-4 w-4" />,
    children: [
      { label: "Pending Applications", href: "/movie-admin/hallers/pending" },
      { label: "Approved Hallers", href: "/movie-admin/hallers/approved" },
      { label: "Rejected Hallers", href: "/movie-admin/hallers/rejected" },
    ],
  },
  {
    label: "Hall Mgmt",
    icon: <Theater className="h-4 w-4" />,
    children: [
      { label: "Pending Halls", href: "/movie-admin/halls/pending" },
      { label: "Approved Halls", href: "/movie-admin/halls/approved" },
    ],
  },
  { label: "Promotions", href: "/movie-admin/advertisements", icon: <Megaphone className="h-4 w-4" /> },
];

function NavGroup({ item, collapsed }: { item: NavItem; collapsed: boolean }) {
  const [location] = useLocation();
  const [open, setOpen] = useState(() =>
    item.children?.some((c) => location.startsWith(c.href)) ?? false
  );

  if (!item.children) {
    const active = location === item.href;
    return (
      <Link
        href={item.href!}
        className={cn(
          "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
          active
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:bg-muted hover:text-foreground",
        )}
      >
        {item.icon}
        {!collapsed && <span>{item.label}</span>}
      </Link>
    );
  }

  return (
    <div>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        {item.icon}
        {!collapsed && (
          <>
            <span className="flex-1 text-left">{item.label}</span>
            {open ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
          </>
        )}
      </button>
      {open && !collapsed && (
        <div className="ml-7 mt-1 space-y-0.5 border-l pl-3">
          {item.children.map((child) => {
            const active = location.startsWith(child.href);
            return (
              <Link
                key={child.href}
                href={child.href}
                className={cn(
                  "block rounded-md px-2 py-1.5 text-xs transition-colors",
                  active
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {child.label}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { admin, logout } = useAdminAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    await logout();
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-30 flex flex-col border-r bg-card transition-all duration-200 lg:relative lg:translate-x-0",
          collapsed ? "w-16" : "w-64",
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        {/* Brand */}
        <div className="flex h-16 items-center gap-3 border-b px-4">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary">
            <Film className="h-4 w-4 text-primary-foreground" />
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate text-sm font-bold">MuvMandu</p>
              <p className="truncate text-xs text-muted-foreground">Admin Panel</p>
            </div>
          )}
          <button
            className="ml-auto hidden text-muted-foreground hover:text-foreground lg:block"
            onClick={() => setCollapsed((v) => !v)}
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
          {NAV.map((item) => (
            <NavGroup key={item.label} item={item} collapsed={collapsed} />
          ))}
        </nav>

        {/* Admin user + logout */}
        <div className="border-t p-3">
          {!collapsed && (
            <div className="mb-2 rounded-lg bg-muted px-3 py-2">
              <p className="truncate text-xs font-medium">{admin?.name}</p>
              <p className="truncate text-xs text-muted-foreground">{admin?.email}</p>
            </div>
          )}
          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
          >
            {loggingOut ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <LogOut className="h-4 w-4" />
            )}
            {!collapsed && "Logout"}
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Topbar */}
        <header className="flex h-16 items-center gap-4 border-b bg-card px-6">
          <button
            className="lg:hidden text-muted-foreground hover:text-foreground"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex-1" />
          <ThemeToggle />
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Shield className="h-4 w-4 text-primary" />
            <span className="hidden sm:block">Super Admin</span>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
