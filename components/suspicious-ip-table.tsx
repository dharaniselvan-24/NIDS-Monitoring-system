"use client";

import { suspiciousIPs } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Globe, Shield, Eye, Ban } from "lucide-react";

const threatColors = {
  critical: "text-destructive",
  high: "text-orange-400",
  medium: "text-yellow-400",
  low: "text-blue-400",
};

const statusIcons = {
  blocked: Ban,
  monitoring: Eye,
  whitelisted: Shield,
};

const statusColors = {
  blocked: "bg-destructive/20 text-destructive",
  monitoring: "bg-yellow-500/20 text-yellow-400",
  whitelisted: "bg-primary/20 text-primary",
};

export function SuspiciousIPTable() {
  return (
    <div className="glass-card rounded-xl p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Suspicious IP Addresses</h3>
          <p className="text-sm text-muted-foreground">
            {suspiciousIPs.filter((ip) => ip.status === "blocked").length} IPs blocked
          </p>
        </div>
        <Globe className="h-5 w-5 text-muted-foreground" />
      </div>
      <div className="space-y-3">
        {suspiciousIPs.map((ip) => {
          const StatusIcon = statusIcons[ip.status];
          return (
            <div
              key={ip.ip}
              className="flex items-center justify-between rounded-lg bg-secondary/30 p-3 hover:bg-secondary/50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div
                  className={cn(
                    "h-2 w-2 rounded-full",
                    ip.threat_level === "critical" && "bg-destructive animate-pulse-red",
                    ip.threat_level === "high" && "bg-orange-500",
                    ip.threat_level === "medium" && "bg-yellow-500",
                    ip.threat_level === "low" && "bg-blue-500"
                  )}
                />
                <div>
                  <p className="font-mono text-sm text-primary">{ip.ip}</p>
                  <p className="text-xs text-muted-foreground">
                    {ip.country} • {ip.attack_count} attacks • {ip.last_seen}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    "text-xs font-medium uppercase",
                    threatColors[ip.threat_level]
                  )}
                >
                  {ip.threat_level}
                </span>
                <span
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs",
                    statusColors[ip.status]
                  )}
                >
                  <StatusIcon className="h-3 w-3" />
                  {ip.status}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
