"use client";

import { Sidebar } from "@/components/sidebar";
import { TopNav } from "@/components/top-nav";
import { AlertsTable } from "@/components/alerts-table";
import { SnortLogsTable } from "@/components/snort-logs-table";
import { alerts, snortLogs } from "@/lib/data";
import { cn } from "@/lib/utils";
import { useState } from "react";
import {
  AlertTriangle,
  Filter,
  Download,
  Search,
  Terminal,
  CheckCircle,
  Clock,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const severityFilters = ["all", "critical", "high", "medium", "low"] as const;
const statusFilters = ["all", "new", "investigating", "resolved"] as const;

export default function AlertsPage() {
  const [severityFilter, setSeverityFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [activeTab, setActiveTab] = useState<"alerts" | "snort">("alerts");
  const [searchText, setSearchText] = useState("");

  const filteredAlerts = alerts.filter((alert) => {
    const matchesSeverity =
      severityFilter === "all" || alert.severity === severityFilter;
    const matchesStatus =
      statusFilter === "all" || alert.status === statusFilter;
    const matchesSearch =
      alert.type.toLowerCase().includes(searchText.toLowerCase()) ||
      alert.source_ip.includes(searchText) ||
      alert.message.toLowerCase().includes(searchText.toLowerCase());
    return matchesSeverity && matchesStatus && matchesSearch;
  });

  const alertStats = {
    total: alerts.length,
    critical: alerts.filter((a) => a.severity === "critical").length,
    high: alerts.filter((a) => a.severity === "high").length,
    new: alerts.filter((a) => a.status === "new").length,
    investigating: alerts.filter((a) => a.status === "investigating").length,
    resolved: alerts.filter((a) => a.status === "resolved").length,
  };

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
                Alerts & Logs
              </h1>
              <p className="text-muted-foreground mt-1">
                Security alerts and Snort IDS logs management
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export Logs
              </Button>
            </div>
          </div>

          {/* Alert Stats */}
          <div className="grid gap-4 md:grid-cols-6">
            <div className="glass-card rounded-xl p-4">
              <p className="text-sm text-muted-foreground">Total Alerts</p>
              <p className="text-2xl font-bold font-mono text-foreground">{alertStats.total}</p>
            </div>
            <div className="glass-card rounded-xl p-4">
              <p className="text-sm text-muted-foreground">Critical</p>
              <p className="text-2xl font-bold font-mono text-destructive">{alertStats.critical}</p>
            </div>
            <div className="glass-card rounded-xl p-4">
              <p className="text-sm text-muted-foreground">High</p>
              <p className="text-2xl font-bold font-mono text-orange-400">{alertStats.high}</p>
            </div>
            <div className="glass-card rounded-xl p-4 flex items-center gap-3">
              <XCircle className="h-5 w-5 text-destructive" />
              <div>
                <p className="text-sm text-muted-foreground">New</p>
                <p className="text-xl font-bold font-mono text-destructive">{alertStats.new}</p>
              </div>
            </div>
            <div className="glass-card rounded-xl p-4 flex items-center gap-3">
              <Clock className="h-5 w-5 text-yellow-400" />
              <div>
                <p className="text-sm text-muted-foreground">Investigating</p>
                <p className="text-xl font-bold font-mono text-yellow-400">{alertStats.investigating}</p>
              </div>
            </div>
            <div className="glass-card rounded-xl p-4 flex items-center gap-3">
              <CheckCircle className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Resolved</p>
                <p className="text-xl font-bold font-mono text-primary">{alertStats.resolved}</p>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="glass-card rounded-xl p-2">
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab("alerts")}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                  activeTab === "alerts"
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-secondary"
                )}
              >
                <AlertTriangle className="h-4 w-4" />
                Security Alerts
              </button>
              <button
                onClick={() => setActiveTab("snort")}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                  activeTab === "snort"
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-secondary"
                )}
              >
                <Terminal className="h-4 w-4" />
                Snort Logs
              </button>
            </div>
          </div>

          {activeTab === "alerts" && (
            <>
              {/* Filter Bar */}
              <div className="glass-card rounded-xl p-4">
                <div className="flex flex-col lg:flex-row gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Search alerts by type, IP, or message..."
                      value={searchText}
                      onChange={(e) => setSearchText(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 rounded-lg bg-secondary/50 border border-border/50 text-sm focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <Filter className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">Severity:</span>
                      {severityFilters.map((filter) => (
                        <button
                          key={filter}
                          onClick={() => setSeverityFilter(filter)}
                          className={cn(
                            "px-3 py-1 rounded-full text-xs font-medium transition-colors capitalize",
                            severityFilter === filter
                              ? filter === "critical"
                                ? "bg-destructive/20 text-destructive"
                                : filter === "high"
                                ? "bg-orange-500/20 text-orange-400"
                                : filter === "medium"
                                ? "bg-yellow-500/20 text-yellow-400"
                                : filter === "low"
                                ? "bg-blue-500/20 text-blue-400"
                                : "bg-primary/20 text-primary"
                              : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                          )}
                        >
                          {filter}
                        </button>
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">Status:</span>
                      {statusFilters.map((filter) => (
                        <button
                          key={filter}
                          onClick={() => setStatusFilter(filter)}
                          className={cn(
                            "px-3 py-1 rounded-full text-xs font-medium transition-colors capitalize",
                            statusFilter === filter
                              ? "bg-primary/20 text-primary"
                              : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                          )}
                        >
                          {filter}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Alerts Table */}
              <AlertsTable showTitle={false} />
            </>
          )}

          {activeTab === "snort" && (
            <>
              {/* Snort Stats */}
              <div className="grid gap-4 md:grid-cols-4">
                <div className="glass-card rounded-xl p-4">
                  <p className="text-sm text-muted-foreground">Total Logs</p>
                  <p className="text-2xl font-bold font-mono text-foreground">{snortLogs.length}</p>
                </div>
                <div className="glass-card rounded-xl p-4">
                  <p className="text-sm text-muted-foreground">Priority 1</p>
                  <p className="text-2xl font-bold font-mono text-destructive">
                    {snortLogs.filter((l) => l.priority === 1).length}
                  </p>
                </div>
                <div className="glass-card rounded-xl p-4">
                  <p className="text-sm text-muted-foreground">Priority 2</p>
                  <p className="text-2xl font-bold font-mono text-orange-400">
                    {snortLogs.filter((l) => l.priority === 2).length}
                  </p>
                </div>
                <div className="glass-card rounded-xl p-4">
                  <p className="text-sm text-muted-foreground">Priority 3</p>
                  <p className="text-2xl font-bold font-mono text-yellow-400">
                    {snortLogs.filter((l) => l.priority === 3).length}
                  </p>
                </div>
              </div>

              {/* Snort Logs Table */}
              <SnortLogsTable />
            </>
          )}
        </main>
      </div>
    </div>
  );
}
