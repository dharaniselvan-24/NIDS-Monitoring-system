"use client";

import {
  Bell,
  Search,
  User,
  Settings,
  LogOut,
  Menu,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface TopNavProps {
  onMenuClick?: () => void;
}

export function TopNav({ onMenuClick }: TopNavProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifications] = useState([
    { id: 1, message: "Critical: SQL Injection detected", time: "2 min ago", type: "critical" },
    { id: 2, message: "High: Port scan from 45.33.32.156", time: "5 min ago", type: "high" },
    { id: 3, message: "Medium: Brute force attempt blocked", time: "8 min ago", type: "medium" },
  ]);

  return (
    <header className="sticky top-0 z-30 glass-card border-b border-border/50">
      <div className="flex h-16 items-center justify-between px-4 md:px-6">
        {/* Left section */}
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="rounded-lg p-2 hover:bg-secondary transition-colors md:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
          
          <div className="hidden md:flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse-green" />
            <span className="text-sm text-muted-foreground">
              System Active | Last Update: <span className="text-foreground font-mono">14:32:45</span>
            </span>
          </div>
        </div>

        {/* Center - Search */}
        <div className={cn(
          "absolute left-1/2 -translate-x-1/2 transition-all duration-300",
          searchOpen ? "w-96" : "w-64"
        )}>
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search alerts, IPs, logs..."
              className="w-full rounded-lg border border-border/50 bg-secondary/50 py-2 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all"
              onFocus={() => setSearchOpen(true)}
              onBlur={() => setSearchOpen(false)}
            />
          </div>
        </div>

        {/* Right section */}
        <div className="flex items-center gap-2">
          {/* Mobile Search */}
          <Button variant="ghost" size="icon" className="md:hidden">
            <Search className="h-5 w-5" />
          </Button>

          {/* Notifications */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-xs text-destructive-foreground">
                  {notifications.length}
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80 glass-card border-border/50">
              <div className="p-3 border-b border-border/50">
                <h3 className="font-semibold">Notifications</h3>
                <p className="text-xs text-muted-foreground">{notifications.length} new alerts</p>
              </div>
              {notifications.map((notification) => (
                <DropdownMenuItem key={notification.id} className="p-3 cursor-pointer">
                  <div className="flex gap-3">
                    <div className={cn(
                      "mt-1 h-2 w-2 rounded-full flex-shrink-0",
                      notification.type === "critical" && "bg-destructive animate-pulse-red",
                      notification.type === "high" && "bg-orange-500",
                      notification.type === "medium" && "bg-yellow-500"
                    )} />
                    <div>
                      <p className="text-sm">{notification.message}</p>
                      <p className="text-xs text-muted-foreground">{notification.time}</p>
                    </div>
                  </div>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem className="p-3 text-center text-primary cursor-pointer">
                <Link href="/alerts" className="w-full">View all alerts</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-primary">
                  <User className="h-4 w-4" />
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 glass-card border-border/50">
              <div className="p-3 border-b border-border/50">
                <p className="font-semibold">Security Admin</p>
                <p className="text-xs text-muted-foreground">admin@nids.local</p>
              </div>
              <DropdownMenuItem className="cursor-pointer">
                <User className="mr-2 h-4 w-4" />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="cursor-pointer text-destructive">
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
