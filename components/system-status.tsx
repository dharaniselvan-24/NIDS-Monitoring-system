"use client";

import { systemStatus } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Server, Shield, Wifi, Activity } from "lucide-react";

const statusItems = [
  {
    name: "Snort Engine",
    icon: Shield,
    status: systemStatus.snort.status,
    details: [
      { label: "Uptime", value: systemStatus.snort.uptime },
      { label: "Rules Loaded", value: systemStatus.snort.rules.toLocaleString() },
      { label: "Alerts Today", value: systemStatus.snort.alerts_today.toString() },
    ],
  },
  {
    name: "Wireshark",
    icon: Activity,
    status: systemStatus.wireshark.status,
    details: [
      { label: "Interface", value: systemStatus.wireshark.interface },
      { label: "Packets", value: systemStatus.wireshark.packets_captured.toLocaleString() },
      { label: "Rate", value: systemStatus.wireshark.capture_rate },
    ],
  },
  {
    name: "Firewall",
    icon: Server,
    status: systemStatus.firewall.status,
    details: [
      { label: "Rules", value: systemStatus.firewall.rules_applied.toString() },
      { label: "Blocked Today", value: systemStatus.firewall.blocked_today.toLocaleString() },
    ],
  },
  {
    name: "IDS Sensors",
    icon: Wifi,
    status: systemStatus.ids.status,
    details: [
      { label: "Active Sensors", value: systemStatus.ids.sensors.toString() },
      { label: "Coverage", value: systemStatus.ids.coverage },
    ],
  },
];

export function SystemStatus() {
  return (
    <div className="glass-card rounded-xl p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold">System Status</h3>
        <p className="text-sm text-muted-foreground">All components operational</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {statusItems.map((item) => (
          <div
            key={item.name}
            className="rounded-lg bg-secondary/30 p-4 hover:bg-secondary/50 transition-colors"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-primary/10 p-2">
                  <item.icon className="h-4 w-4 text-primary" />
                </div>
                <span className="font-medium">{item.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "h-2 w-2 rounded-full",
                    item.status === "running" || item.status === "active" || item.status === "capturing" || item.status === "monitoring"
                      ? "bg-primary animate-pulse-green"
                      : "bg-destructive"
                  )}
                />
                <span className="text-xs text-primary capitalize">{item.status}</span>
              </div>
            </div>
            <div className="space-y-1">
              {item.details.map((detail) => (
                <div
                  key={detail.label}
                  className="flex justify-between text-xs"
                >
                  <span className="text-muted-foreground">{detail.label}</span>
                  <span className="font-mono text-foreground">{detail.value}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
