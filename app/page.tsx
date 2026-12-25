"use client";

import { Sidebar } from "@/components/sidebar";
import { TopNav } from "@/components/top-nav";
import { StatCard } from "@/components/stat-card";
import { TrafficChart } from "@/components/traffic-chart";
import { AlertsTable } from "@/components/alerts-table";
import { SuspiciousIPTable } from "@/components/suspicious-ip-table";
import { SnortLogsTable } from "@/components/snort-logs-table";
import { SystemStatus } from "@/components/system-status";
import { RecentActivity } from "@/components/recent-activity";
import { dashboardStats } from "@/lib/data";
import {
  Network,
  ShieldAlert,
  ShieldX,
  Wifi,
} from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="pl-20 md:pl-64 transition-all duration-300">
        <TopNav />
        <main className="p-4 md:p-6 space-y-6">
          {/* Page Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground">
                Security Dashboard
              </h1>
              <p className="text-muted-foreground mt-1">
                Network Intrusion Detection System - Snort & Wireshark
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 text-primary text-sm">
                <span className="h-2 w-2 rounded-full bg-primary animate-pulse-green" />
                All Systems Operational
              </span>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatCard
              title="Total Packets Monitored"
              value={dashboardStats.totalPackets}
              icon={Network}
              variant="success"
              trend={{ value: 12.5, isPositive: true }}
            />
            <StatCard
              title="Attacks Detected"
              value={dashboardStats.attacksDetected}
              icon={ShieldAlert}
              variant="danger"
              trend={{ value: 8.2, isPositive: false }}
            />
            <StatCard
              title="Threats Blocked"
              value={dashboardStats.threatsBlocked}
              icon={ShieldX}
              variant="warning"
              trend={{ value: 15.3, isPositive: true }}
            />
            <StatCard
              title="Active Connections"
              value={dashboardStats.activeConnections}
              icon={Wifi}
              variant="default"
              trend={{ value: 3.1, isPositive: true }}
            />
          </div>

          {/* Traffic Chart */}
          <TrafficChart />

          {/* Alerts and Suspicious IPs */}
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <AlertsTable limit={5} />
            </div>
            <div className="lg:col-span-1">
              <SuspiciousIPTable />
            </div>
          </div>

          {/* Snort Logs and System Status */}
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <SnortLogsTable limit={5} />
            </div>
            <div className="lg:col-span-1 space-y-6">
              <SystemStatus />
              <RecentActivity />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
