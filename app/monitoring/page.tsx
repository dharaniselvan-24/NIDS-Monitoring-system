"use client";

import { Sidebar } from "@/components/sidebar";
import { TopNav } from "@/components/top-nav";
import { trafficData } from "@/lib/data";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Activity, Wifi, Server, Shield, AlertTriangle, Globe } from "lucide-react";

const protocolData = [
  { name: "TCP", value: 45, color: "#4ade80" },
  { name: "UDP", value: 25, color: "#38bdf8" },
  { name: "HTTP", value: 15, color: "#facc15" },
  { name: "HTTPS", value: 10, color: "#a78bfa" },
  { name: "Other", value: 5, color: "#64748b" },
];

const attackTypeData = [
  { type: "Port Scan", count: 234 },
  { type: "SQL Injection", count: 156 },
  { type: "XSS", count: 89 },
  { type: "DDoS", count: 67 },
  { type: "Brute Force", count: 45 },
  { type: "Malware", count: 23 },
];

const bandwidthData = [
  { time: "14:00", inbound: 2.4, outbound: 1.8 },
  { time: "14:05", inbound: 2.8, outbound: 2.1 },
  { time: "14:10", inbound: 3.2, outbound: 2.4 },
  { time: "14:15", inbound: 2.9, outbound: 2.2 },
  { time: "14:20", inbound: 3.5, outbound: 2.6 },
  { time: "14:25", inbound: 3.8, outbound: 2.9 },
  { time: "14:30", inbound: 4.1, outbound: 3.2 },
  { time: "14:35", inbound: 3.9, outbound: 3.0 },
];

const liveStats = [
  { label: "Active Sessions", value: "1,456", icon: Wifi, trend: "+12" },
  { label: "Bandwidth Usage", value: "4.1 Gbps", icon: Activity, trend: "+8%" },
  { label: "Monitored Hosts", value: "247", icon: Server, trend: "stable" },
  { label: "Active Rules", value: "32,456", icon: Shield, trend: "+156" },
];

export default function MonitoringPage() {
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
                Live Monitoring
              </h1>
              <p className="text-muted-foreground mt-1">
                Real-time network traffic analysis and threat detection
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 text-primary text-sm">
                <span className="h-2 w-2 rounded-full bg-primary animate-pulse-green" />
                Live Capture Active
              </span>
            </div>
          </div>

          {/* Live Stats */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {liveStats.map((stat) => (
              <div key={stat.label} className="glass-card rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold font-mono text-primary mt-1">
                      {stat.value}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {stat.trend}
                    </p>
                  </div>
                  <div className="rounded-lg bg-primary/10 p-3">
                    <stat.icon className="h-5 w-5 text-primary" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Main Charts Grid */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Real-time Traffic */}
            <div className="glass-card rounded-xl p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Real-time Traffic</h3>
                  <p className="text-sm text-muted-foreground">Packets per second</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-primary animate-pulse-green" />
                  <span className="text-xs text-muted-foreground">Live</span>
                </div>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trafficData}>
                    <defs>
                      <linearGradient id="colorIncoming2" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#4ade80" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#4ade80" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="time" stroke="#64748b" fontSize={12} />
                    <YAxis stroke="#64748b" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "rgba(15, 23, 42, 0.9)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        borderRadius: "8px",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="incoming"
                      stroke="#4ade80"
                      strokeWidth={2}
                      fill="url(#colorIncoming2)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Bandwidth Usage */}
            <div className="glass-card rounded-xl p-6">
              <div className="mb-4">
                <h3 className="text-lg font-semibold">Bandwidth Usage</h3>
                <p className="text-sm text-muted-foreground">Gbps over time</p>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={bandwidthData}>
                    <defs>
                      <linearGradient id="colorInbound" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#4ade80" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#4ade80" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorOutbound" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="time" stroke="#64748b" fontSize={12} />
                    <YAxis stroke="#64748b" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "rgba(15, 23, 42, 0.9)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        borderRadius: "8px",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="inbound"
                      stroke="#4ade80"
                      strokeWidth={2}
                      fill="url(#colorInbound)"
                      name="Inbound"
                    />
                    <Area
                      type="monotone"
                      dataKey="outbound"
                      stroke="#38bdf8"
                      strokeWidth={2}
                      fill="url(#colorOutbound)"
                      name="Outbound"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Protocol Distribution and Attack Types */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Protocol Distribution */}
            <div className="glass-card rounded-xl p-6">
              <div className="mb-4">
                <h3 className="text-lg font-semibold">Protocol Distribution</h3>
                <p className="text-sm text-muted-foreground">Traffic by protocol type</p>
              </div>
              <div className="flex items-center gap-8">
                <div className="h-48 w-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={protocolData}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={70}
                        paddingAngle={2}
                        dataKey="value"
                      >
                        {protocolData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "rgba(15, 23, 42, 0.9)",
                          border: "1px solid rgba(255,255,255,0.1)",
                          borderRadius: "8px",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-2">
                  {protocolData.map((protocol) => (
                    <div key={protocol.name} className="flex items-center gap-3">
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: protocol.color }}
                      />
                      <span className="text-sm text-muted-foreground">
                        {protocol.name}
                      </span>
                      <span className="text-sm font-mono text-foreground">
                        {protocol.value}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Attack Types */}
            <div className="glass-card rounded-xl p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Attack Types Detected</h3>
                  <p className="text-sm text-muted-foreground">Last 24 hours</p>
                </div>
                <AlertTriangle className="h-5 w-5 text-destructive" />
              </div>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={attackTypeData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis type="number" stroke="#64748b" fontSize={12} />
                    <YAxis
                      type="category"
                      dataKey="type"
                      stroke="#64748b"
                      fontSize={11}
                      width={80}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "rgba(15, 23, 42, 0.9)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        borderRadius: "8px",
                      }}
                    />
                    <Bar dataKey="count" fill="#ef4444" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Geographic Threat Map Placeholder */}
          <div className="glass-card rounded-xl p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">Threat Origin Map</h3>
                <p className="text-sm text-muted-foreground">Geographic distribution of attacks</p>
              </div>
              <Globe className="h-5 w-5 text-primary" />
            </div>
            <div className="h-64 rounded-lg bg-secondary/30 flex items-center justify-center border border-border/50">
              <div className="text-center">
                <Globe className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground">Geographic threat visualization</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Connect to threat intelligence feed for live data
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
