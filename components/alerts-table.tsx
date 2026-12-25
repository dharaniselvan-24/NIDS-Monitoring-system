"use client";

import { alerts, type Alert } from "@/lib/data";
import { cn } from "@/lib/utils";
import { AlertTriangle, Shield, Bug, Scan, Ban, Globe } from "lucide-react";

const severityColors = {
  critical: "bg-destructive/20 text-destructive border-destructive/50",
  high: "bg-orange-500/20 text-orange-400 border-orange-500/50",
  medium: "bg-yellow-500/20 text-yellow-400 border-yellow-500/50",
  low: "bg-blue-500/20 text-blue-400 border-blue-500/50",
};

const statusColors = {
  new: "bg-destructive/20 text-destructive",
  investigating: "bg-yellow-500/20 text-yellow-400",
  resolved: "bg-primary/20 text-primary",
};

const typeIcons: Record<string, React.ElementType> = {
  "SQL Injection": Bug,
  "Port Scan": Scan,
  "Brute Force": Shield,
  "Malware C2": AlertTriangle,
  "Policy Violation": Ban,
  "DDoS Attack": Globe,
  "XSS Attempt": Bug,
  "Data Exfiltration": AlertTriangle,
};

interface AlertsTableProps {
  limit?: number;
  showTitle?: boolean;
}

export function AlertsTable({ limit, showTitle = true }: AlertsTableProps) {
  const displayAlerts = limit ? alerts.slice(0, limit) : alerts;

  return (
    <div className="glass-card rounded-xl p-6">
      {showTitle && (
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold">Live Intrusion Alerts</h3>
            <p className="text-sm text-muted-foreground">
              {alerts.filter((a) => a.status === "new").length} new alerts
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-destructive animate-pulse-red" />
            <span className="text-sm text-muted-foreground">Live</span>
          </div>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border/50">
              <th className="pb-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Severity
              </th>
              <th className="pb-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Type
              </th>
              <th className="pb-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Source IP
              </th>
              <th className="pb-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Destination
              </th>
              <th className="pb-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Time
              </th>
              <th className="pb-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {displayAlerts.map((alert) => {
              const Icon = typeIcons[alert.type] || AlertTriangle;
              return (
                <tr
                  key={alert.id}
                  className="border-b border-border/30 hover:bg-secondary/30 transition-colors cursor-pointer"
                >
                  <td className="py-4">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full border px-2 py-1 text-xs font-medium",
                        severityColors[alert.severity]
                      )}
                    >
                      {alert.severity === "critical" && (
                        <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" />
                      )}
                      {alert.severity.toUpperCase()}
                    </span>
                  </td>
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{alert.type}</span>
                    </div>
                  </td>
                  <td className="py-4">
                    <span className="font-mono text-sm text-primary">
                      {alert.source_ip}
                    </span>
                  </td>
                  <td className="py-4">
                    <span className="font-mono text-sm text-muted-foreground">
                      {alert.destination_ip}
                    </span>
                  </td>
                  <td className="py-4">
                    <span className="text-sm text-muted-foreground">
                      {alert.timestamp.split(" ")[1]}
                    </span>
                  </td>
                  <td className="py-4">
                    <span
                      className={cn(
                        "inline-flex rounded-full px-2 py-1 text-xs font-medium",
                        statusColors[alert.status]
                      )}
                    >
                      {alert.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
