"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Map,
  Building2,
  BarChart3,
  Brain,
  Heart,
  PieChart,
  TrendingUp,
  Settings,
  ChevronLeft,
  ChevronRight,
  Search,
  Bell,
  Zap,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/auth-context";

interface NavItem {
  label: string;
  icon: React.ElementType;
  href: string;
}

const navItems: NavItem[] = [
  { label: "Map", icon: Map, href: "/dashboard" },
  { label: "Listings", icon: Building2, href: "/dashboard/listings" },
  { label: "Analyzer", icon: BarChart3, href: "/dashboard/analyzer" },
  { label: "AI Assistant", icon: Brain, href: "/dashboard/ai-assistant" },
  { label: "Saved Deals", icon: Heart, href: "/dashboard/saved-deals" },
  { label: "Portfolio", icon: PieChart, href: "/dashboard/portfolio" },
  { label: "Markets", icon: TrendingUp, href: "/dashboard/markets" },
  { label: "Settings", icon: Settings, href: "/dashboard/settings" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading, logout } = useAuth();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  function isActive(href: string): boolean {
    if (href === "/dashboard") {
      return pathname === "/dashboard";
    }
    return pathname.startsWith(href);
  }

  const initials = user
    ? `${user.firstName?.[0] || ""}${user.lastName?.[0] || ""}`.toUpperCase()
    : "..";
  const displayName = user ? `${user.firstName} ${user.lastName}` : "Loading...";
  const displayEmail = user?.email || "";
  const tier = user?.subscriptionTier || "FREE";

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-zinc-900">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent" />
          <span className="text-sm text-zinc-400">Loading...</span>
        </div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="flex h-screen overflow-hidden bg-zinc-900">
      {/* Sidebar */}
      <aside
        className={cn(
          "relative flex flex-col border-r border-zinc-800 bg-zinc-950 transition-all duration-300",
          sidebarOpen ? "w-64" : "w-[72px]"
        )}
      >
        {/* Logo */}
        <div className="flex h-16 items-center gap-3 border-b border-zinc-800 px-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-600 font-bold text-white text-sm">
            IO
          </div>
          {sidebarOpen && (
            <span className="text-lg font-semibold tracking-tight text-white whitespace-nowrap">
              InvestorOS
            </span>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-emerald-500/10 text-emerald-500"
                    : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
                )}
              >
                <Icon
                  className={cn(
                    "h-5 w-5 shrink-0",
                    active ? "text-emerald-500" : "text-zinc-400"
                  )}
                />
                {sidebarOpen && <span className="whitespace-nowrap">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Collapse toggle */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="absolute -right-3 top-20 flex h-6 w-6 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900 text-zinc-400 hover:text-white transition-colors"
        >
          {sidebarOpen ? (
            <ChevronLeft className="h-3.5 w-3.5" />
          ) : (
            <ChevronRight className="h-3.5 w-3.5" />
          )}
        </button>

        {/* Bottom section: User / Upgrade */}
        <div className="border-t border-zinc-800 p-3">
          {sidebarOpen ? (
            <div className="space-y-3">
              {tier === "FREE" && (
                <Link
                  href="/dashboard/settings"
                  className="flex w-full items-center gap-2 rounded-lg bg-gradient-to-r from-amber-500/10 to-orange-500/10 px-3 py-2 text-sm font-medium text-amber-500 hover:from-amber-500/20 hover:to-orange-500/20 transition-colors"
                >
                  <Zap className="h-4 w-4 shrink-0" />
                  <span>Upgrade to Pro</span>
                </Link>
              )}
              <div className="flex items-center gap-3 rounded-lg px-3 py-2">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">
                  {initials}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-white">
                    {displayName}
                  </p>
                  <p className="truncate text-xs text-zinc-500">
                    {displayEmail}
                  </p>
                </div>
                <button
                  onClick={logout}
                  className="text-zinc-500 hover:text-white transition-colors"
                  title="Sign out"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3">
              {tier === "FREE" && (
                <Link
                  href="/dashboard/settings"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-r from-amber-500/10 to-orange-500/10 text-amber-500 hover:from-amber-500/20 hover:to-orange-500/20 transition-colors"
                >
                  <Zap className="h-4 w-4" />
                </Link>
              )}
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">
                {initials}
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Main content area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top header */}
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-zinc-800 bg-zinc-950 px-6">
          {/* Search */}
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              placeholder="Search properties, markets, deals..."
              className="h-9 w-full rounded-lg border border-zinc-800 bg-zinc-900 pl-10 pr-4 text-sm text-zinc-300 placeholder:text-zinc-600 focus:border-emerald-500/50 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-colors"
            />
          </div>

          {/* Right side */}
          <div className="flex items-center gap-4 ml-4">
            <button className="relative flex h-9 w-9 items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-800 hover:text-white transition-colors">
              <Bell className="h-5 w-5" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-emerald-500" />
            </button>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white cursor-pointer">
              {initials}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto bg-zinc-900 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
