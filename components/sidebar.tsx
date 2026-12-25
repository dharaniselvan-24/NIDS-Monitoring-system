"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Activity,
  FileSearch,
  AlertTriangle,
  Info,
  Shield,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/monitoring", label: "Live Monitoring", icon: Activity },
  { href: "/packets", label: "Packet Analysis", icon: FileSearch },
  { href: "/alerts", label: "Alerts & Logs", icon: AlertTriangle },
  { href: "/about", label: "About Project", icon: Info },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 h-screen glass-card transition-all duration-300",
        collapsed ? "w-20" : "w-64"
      )}
    >
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex h-20 items-center justify-between border-b border-border/50 px-4">
          {!collapsed && (
            <div className="flex items-center gap-3">
              <div className="relative">
                <Shield className="h-10 w-10 text-primary" />
                <div className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-primary animate-pulse-green" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-foreground">NIDS</h1>
                <p className="text-xs text-muted-foreground">Security Center</p>
              </div>
            </div>
          )}
          {collapsed && (
            <Shield className="mx-auto h-10 w-10 text-primary" />
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="rounded-lg p-2 hover:bg-secondary transition-colors"
          >
            {collapsed ? (
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            ) : (
              <ChevronLeft className="h-5 w-5 text-muted-foreground" />
            )}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2 p-4">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-primary/10 text-primary glow-green"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                )}
              >
                <item.icon
                  className={cn(
                    "h-5 w-5 flex-shrink-0",
                    isActive && "text-glow-green"
                  )}
                />
                {!collapsed && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* System Status */}
        <div className="border-t border-border/50 p-4">
          <div className={cn("space-y-2", collapsed && "hidden")}>
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">System Status</span>
              <span className="flex items-center gap-1 text-primary">
                <span className="h-2 w-2 rounded-full bg-primary animate-pulse-green" />
                Online
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Snort Engine</span>
              <span className="text-primary">Running</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Wireshark</span>
              <span className="text-primary">Capturing</span>
            </div>
          </div>
          {collapsed && (
            <div className="flex justify-center">
              <span className="h-3 w-3 rounded-full bg-primary animate-pulse-green" />
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
