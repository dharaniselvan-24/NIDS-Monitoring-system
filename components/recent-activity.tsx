"use client";

import { recentActivity } from "@/lib/data";
import { cn } from "@/lib/utils";
import {
  AlertTriangle,
  Ban,
  Settings,
  Shield,
  AlertCircle,
  ShieldCheck,
} from "lucide-react";

const activityIcons: Record<string, React.ElementType> = {
  alert: AlertTriangle,
  block: Ban,
  config: Settings,
  threat: Shield,
  warning: AlertCircle,
  defense: ShieldCheck,
};

const activityColors: Record<string, string> = {
  alert: "bg-destructive/10 text-destructive",
  block: "bg-orange-500/10 text-orange-400",
  config: "bg-blue-500/10 text-blue-400",
  threat: "bg-destructive/10 text-destructive",
  warning: "bg-yellow-500/10 text-yellow-400",
  defense: "bg-primary/10 text-primary",
};

export function RecentActivity() {
  return (
    <div className="glass-card rounded-xl p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold">Recent Activity</h3>
        <p className="text-sm text-muted-foreground">Latest system events</p>
      </div>
      <div className="space-y-4">
        {recentActivity.map((activity, index) => {
          const Icon = activityIcons[activity.type] || AlertCircle;
          return (
            <div
              key={index}
              className="flex items-start gap-3 pb-4 border-b border-border/30 last:border-0 last:pb-0"
            >
              <div
                className={cn(
                  "rounded-lg p-2 mt-0.5",
                  activityColors[activity.type]
                )}
              >
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">{activity.action}</p>
                  <span className="text-xs text-muted-foreground font-mono">
                    {activity.time}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-1 truncate">
                  {activity.details}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
