"use client";

import { Sidebar } from "@/components/sidebar";
import { TopNav } from "@/components/top-nav";
import { packetData } from "@/lib/data";
import { cn } from "@/lib/utils";
import { useState } from "react";
import {
  Search,
  Filter,
  Download,
  Play,
  Pause,
  RefreshCw,
  FileSearch,
  ArrowUpDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const protocolColors: Record<string, string> = {
  TCP: "bg-primary/20 text-primary border-primary/50",
  UDP: "bg-blue-500/20 text-blue-400 border-blue-500/50",
  HTTP: "bg-yellow-500/20 text-yellow-400 border-yellow-500/50",
  HTTPS: "bg-purple-500/20 text-purple-400 border-purple-500/50",
  SSH: "bg-orange-500/20 text-orange-400 border-orange-500/50",
  DNS: "bg-cyan-500/20 text-cyan-400 border-cyan-500/50",
  FTP: "bg-pink-500/20 text-pink-400 border-pink-500/50",
};

const flagColors: Record<string, string> = {
  SYN: "bg-primary/20 text-primary",
  ACK: "bg-blue-500/20 text-blue-400",
  PSH: "bg-yellow-500/20 text-yellow-400",
  FIN: "bg-orange-500/20 text-orange-400",
  RST: "bg-destructive/20 text-destructive",
};

export default function PacketsPage() {
  const [isCapturing, setIsCapturing] = useState(true);
  const [selectedPacket, setSelectedPacket] = useState<string | null>(null);
  const [filterText, setFilterText] = useState("");

  const filteredPackets = packetData.filter(
    (packet) =>
      packet.source_ip.includes(filterText) ||
      packet.destination_ip.includes(filterText) ||
      packet.protocol.toLowerCase().includes(filterText.toLowerCase()) ||
      packet.info.toLowerCase().includes(filterText.toLowerCase())
  );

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
                Packet Analysis
              </h1>
              <p className="text-muted-foreground mt-1">
                Deep packet inspection with Wireshark integration
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant={isCapturing ? "default" : "outline"}
                size="sm"
                onClick={() => setIsCapturing(!isCapturing)}
                className={cn(
                  isCapturing && "bg-primary text-primary-foreground"
                )}
              >
                {isCapturing ? (
                  <>
                    <Pause className="h-4 w-4 mr-2" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 mr-2" />
                    Capture
                  </>
                )}
              </Button>
              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export PCAP
              </Button>
            </div>
          </div>

          {/* Capture Stats */}
          <div className="grid gap-4 md:grid-cols-4">
            <div className="glass-card rounded-xl p-4">
              <p className="text-sm text-muted-foreground">Total Packets</p>
              <p className="text-2xl font-bold font-mono text-primary">1,847,293</p>
            </div>
            <div className="glass-card rounded-xl p-4">
              <p className="text-sm text-muted-foreground">Capture Rate</p>
              <p className="text-2xl font-bold font-mono text-foreground">2,456 pps</p>
            </div>
            <div className="glass-card rounded-xl p-4">
              <p className="text-sm text-muted-foreground">Data Captured</p>
              <p className="text-2xl font-bold font-mono text-foreground">4.2 GB</p>
            </div>
            <div className="glass-card rounded-xl p-4">
              <p className="text-sm text-muted-foreground">Interface</p>
              <p className="text-2xl font-bold font-mono text-foreground">eth0</p>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="glass-card rounded-xl p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Filter by IP, protocol, or content... (e.g., ip.src == 192.168.1.1)"
                  value={filterText}
                  onChange={(e) => setFilterText(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-lg bg-secondary/50 border border-border/50 text-sm focus:outline-none focus:border-primary font-mono"
                />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Advanced Filter
                </Button>
                <Button variant="outline" size="sm">
                  <ArrowUpDown className="h-4 w-4 mr-2" />
                  Sort
                </Button>
              </div>
            </div>
          </div>

          {/* Packet Table */}
          <div className="glass-card rounded-xl p-6">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileSearch className="h-5 w-5 text-primary" />
                <div>
                  <h3 className="text-lg font-semibold">Captured Packets</h3>
                  <p className="text-sm text-muted-foreground">
                    Showing {filteredPackets.length} packets
                  </p>
                </div>
              </div>
              {isCapturing && (
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-primary animate-pulse-green" />
                  <span className="text-sm text-primary">Live Capture</span>
                </div>
              )}
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border/50">
                    <th className="pb-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      No.
                    </th>
                    <th className="pb-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Time
                    </th>
                    <th className="pb-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Source
                    </th>
                    <th className="pb-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Destination
                    </th>
                    <th className="pb-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Protocol
                    </th>
                    <th className="pb-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Length
                    </th>
                    <th className="pb-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Flags
                    </th>
                    <th className="pb-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Info
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPackets.map((packet, index) => (
                    <tr
                      key={packet.id}
                      onClick={() => setSelectedPacket(packet.id)}
                      className={cn(
                        "border-b border-border/30 cursor-pointer transition-colors",
                        selectedPacket === packet.id
                          ? "bg-primary/10"
                          : "hover:bg-secondary/30"
                      )}
                    >
                      <td className="py-3">
                        <span className="text-sm text-muted-foreground">
                          {index + 1}
                        </span>
                      </td>
                      <td className="py-3">
                        <span className="font-mono text-xs text-muted-foreground">
                          {packet.timestamp}
                        </span>
                      </td>
                      <td className="py-3">
                        <span className="font-mono text-sm text-primary">
                          {packet.source_ip}
                        </span>
                      </td>
                      <td className="py-3">
                        <span className="font-mono text-sm text-muted-foreground">
                          {packet.destination_ip}
                        </span>
                      </td>
                      <td className="py-3">
                        <span
                          className={cn(
                            "inline-flex rounded-full border px-2 py-0.5 text-xs font-medium",
                            protocolColors[packet.protocol] || "bg-secondary text-foreground"
                          )}
                        >
                          {packet.protocol}
                        </span>
                      </td>
                      <td className="py-3">
                        <span className="text-sm text-muted-foreground">
                          {packet.length}
                        </span>
                      </td>
                      <td className="py-3">
                        <div className="flex gap-1">
                          {packet.flags.map((flag) => (
                            <span
                              key={flag}
                              className={cn(
                                "rounded px-1.5 py-0.5 text-xs font-mono",
                                flagColors[flag] || "bg-secondary text-foreground"
                              )}
                            >
                              {flag}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="py-3">
                        <span className="text-sm text-foreground truncate max-w-48 block">
                          {packet.info}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Packet Details (if selected) */}
          {selectedPacket && (
            <div className="glass-card rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-4">Packet Details</h3>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-3">
                  <div className="rounded-lg bg-secondary/30 p-3">
                    <p className="text-xs text-muted-foreground mb-1">Frame</p>
                    <pre className="text-xs font-mono text-foreground overflow-x-auto">
{`Frame Length: 1420 bytes
Arrival Time: Jan 15, 2024 14:32:45.123456
Capture Interface: eth0`}
                    </pre>
                  </div>
                  <div className="rounded-lg bg-secondary/30 p-3">
                    <p className="text-xs text-muted-foreground mb-1">Ethernet II</p>
                    <pre className="text-xs font-mono text-foreground overflow-x-auto">
{`Src MAC: 00:1a:2b:3c:4d:5e
Dst MAC: 00:5e:4d:3c:2b:1a
Type: IPv4 (0x0800)`}
                    </pre>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="rounded-lg bg-secondary/30 p-3">
                    <p className="text-xs text-muted-foreground mb-1">IP Header</p>
                    <pre className="text-xs font-mono text-foreground overflow-x-auto">
{`Version: 4
Header Length: 20 bytes
TTL: 64
Protocol: TCP (6)
Source: 192.168.1.105
Destination: 10.0.0.50`}
                    </pre>
                  </div>
                  <div className="rounded-lg bg-secondary/30 p-3">
                    <p className="text-xs text-muted-foreground mb-1">TCP Header</p>
                    <pre className="text-xs font-mono text-foreground overflow-x-auto">
{`Src Port: 45234
Dst Port: 443
Seq: 1234567890
Ack: 987654321
Flags: SYN, ACK`}
                    </pre>
                  </div>
                </div>
              </div>
              <div className="mt-4 rounded-lg bg-secondary/30 p-3">
                <p className="text-xs text-muted-foreground mb-1">Hex Dump</p>
                <pre className="text-xs font-mono text-primary overflow-x-auto">
{`0000   00 1a 2b 3c 4d 5e 00 5e 4d 3c 2b 1a 08 00 45 00
0010   05 8c 12 34 40 00 40 06 78 9a c0 a8 01 69 0a 00
0020   00 32 b0 b2 01 bb 49 96 02 d2 3a de 68 91 80 18
0030   01 f6 fe 80 00 00 01 01 08 0a 00 9c 27 24 00 98`}
                </pre>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
