"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  variant?: "default" | "success" | "danger" | "warning";
  suffix?: string;
}

export function StatCard({
  title,
  value,
  icon: Icon,
  trend,
  variant = "default",
  suffix,
}: StatCardProps) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const duration = 1500;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [value]);

  const variantStyles = {
    default: "text-primary",
    success: "text-primary",
    danger: "text-destructive",
    warning: "text-yellow-500",
  };

  return (
    <div className="glass-card rounded-xl p-6 transition-all duration-300 hover:scale-[1.02]">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <div className="mt-2 flex items-baseline gap-2">
            <span
              className={cn(
                "text-3xl font-bold font-mono animate-count",
                variantStyles[variant]
              )}
            >
              {displayValue.toLocaleString()}
            </span>
            {suffix && (
              <span className="text-sm text-muted-foreground">{suffix}</span>
            )}
          </div>
          {trend && (
            <p
              className={cn(
                "mt-2 text-xs",
                trend.isPositive ? "text-primary" : "text-destructive"
              )}
            >
              {trend.isPositive ? "↑" : "↓"} {trend.value}% from last hour
            </p>
          )}
        </div>
        <div
          className={cn(
            "rounded-lg p-3",
            variant === "default" && "bg-primary/10",
            variant === "success" && "bg-primary/10",
            variant === "danger" && "bg-destructive/10",
            variant === "warning" && "bg-yellow-500/10"
          )}
        >
          <Icon
            className={cn(
              "h-6 w-6",
              variantStyles[variant]
            )}
          />
        </div>
      </div>
    </div>
  );
}
