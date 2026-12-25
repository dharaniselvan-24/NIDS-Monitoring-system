"use client";

import { snortLogs } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Terminal } from "lucide-react";

const priorityColors = {
  1: "bg-destructive/20 text-destructive border-destructive/50",
  2: "bg-orange-500/20 text-orange-400 border-orange-500/50",
  3: "bg-yellow-500/20 text-yellow-400 border-yellow-500/50",
};

interface SnortLogsTableProps {
  limit?: number;
}

export function SnortLogsTable({ limit }: SnortLogsTableProps) {
  const displayLogs = limit ? snortLogs.slice(0, limit) : snortLogs;

  return (
    <div className="glass-card rounded-xl p-6">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-primary/10 p-2">
            <Terminal className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">Snort Alert Logs</h3>
            <p className="text-sm text-muted-foreground">IDS engine output</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-primary animate-pulse-green" />
          <span className="text-sm text-primary">Running</span>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border/50">
              <th className="pb-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Time
              </th>
              <th className="pb-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                SID
              </th>
              <th className="pb-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Priority
              </th>
              <th className="pb-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Classification
              </th>
              <th className="pb-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Source
              </th>
              <th className="pb-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Destination
              </th>
            </tr>
          </thead>
          <tbody>
            {displayLogs.map((log) => (
              <tr
                key={log.id}
                className="border-b border-border/30 hover:bg-secondary/30 transition-colors cursor-pointer"
              >
                <td className="py-3">
                  <span className="font-mono text-sm text-muted-foreground">
                    {log.timestamp}
                  </span>
                </td>
                <td className="py-3">
                  <span className="font-mono text-sm text-primary">
                    {log.sid}
                  </span>
                </td>
                <td className="py-3">
                  <span
                    className={cn(
                      "inline-flex rounded-full border px-2 py-0.5 text-xs font-medium",
                      priorityColors[log.priority as keyof typeof priorityColors]
                    )}
                  >
                    P{log.priority}
                  </span>
                </td>
                <td className="py-3">
                  <span className="text-sm text-foreground line-clamp-1">
                    {log.classification}
                  </span>
                </td>
                <td className="py-3">
                  <span className="font-mono text-xs text-muted-foreground">
                    {log.source}
                  </span>
                </td>
                <td className="py-3">
                  <span className="font-mono text-xs text-muted-foreground">
                    {log.destination}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
