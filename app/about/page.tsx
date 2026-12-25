"use client";

import { Sidebar } from "@/components/sidebar";
import { TopNav } from "@/components/top-nav";
import {
  Shield,
  Network,
  Eye,
  BookOpen,
  Users,
  Github,
  Mail,
  ExternalLink,
} from "lucide-react";

const teamMembers = [
  { name: "Student Name 1", role: "Project Lead & Backend Developer", email: "student1@college.edu" },
  { name: "Student Name 2", role: "Frontend Developer", email: "student2@college.edu" },
  { name: "Student Name 3", role: "Network Security Analyst", email: "student3@college.edu" },
];

const technologies = [
  { name: "Snort", description: "Open-source network intrusion detection system (NIDS)", icon: Shield },
  { name: "Wireshark", description: "Network protocol analyzer for packet capture and analysis", icon: Eye },
  { name: "Flask", description: "Python web framework for backend API development", icon: Network },
  { name: "Next.js", description: "React framework for the frontend dashboard", icon: BookOpen },
];

const features = [
  "Real-time network traffic monitoring and visualization",
  "Packet capture and deep packet inspection",
  "Intrusion detection using Snort rule-based engine",
  "Alert management with severity classification",
  "Suspicious IP tracking and blocking",
  "Protocol analysis and traffic statistics",
  "Export capabilities for forensic analysis",
  "Dashboard with live status updates",
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="pl-20 md:pl-64 transition-all duration-300">
        <TopNav />
        <main className="p-4 md:p-6 space-y-6">
          {/* Hero Section */}
          <div className="glass-card rounded-xl p-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <Shield className="h-20 w-20 text-primary" />
                <div className="absolute -right-2 -top-2 h-6 w-6 rounded-full bg-primary animate-pulse-green" />
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Network Intrusion Detection System
            </h1>
            <p className="text-xl text-primary mb-2">Using Snort and Wireshark</p>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A comprehensive network security monitoring solution for real-time threat detection,
              packet analysis, and intrusion prevention. Built as a college project to demonstrate
              practical implementation of cybersecurity concepts.
            </p>
          </div>

          {/* Project Overview */}
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="glass-card rounded-xl p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary" />
                Project Overview
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  This Network Intrusion Detection System (NIDS) is designed to monitor network
                  traffic in real-time, detect potential security threats, and alert administrators
                  about suspicious activities.
                </p>
                <p>
                  The system integrates Snort, a powerful open-source IDS, with Wireshark&apos;s packet
                  capture capabilities to provide comprehensive network security monitoring.
                </p>
                <p>
                  The frontend dashboard provides an intuitive interface for security analysts to
                  monitor alerts, analyze packets, and manage threat responses effectively.
                </p>
              </div>
            </div>

            <div className="glass-card rounded-xl p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                Key Features
              </h2>
              <ul className="space-y-2">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Technologies Used */}
          <div className="glass-card rounded-xl p-6">
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <Network className="h-5 w-5 text-primary" />
              Technologies Used
            </h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {technologies.map((tech) => (
                <div
                  key={tech.name}
                  className="rounded-lg bg-secondary/30 p-4 hover:bg-secondary/50 transition-colors"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="rounded-lg bg-primary/10 p-2">
                      <tech.icon className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="font-semibold">{tech.name}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">{tech.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Architecture */}
          <div className="glass-card rounded-xl p-6">
            <h2 className="text-xl font-semibold mb-6">System Architecture</h2>
            <div className="rounded-lg bg-secondary/30 p-6 border border-border/50">
              <div className="grid gap-4 md:grid-cols-5 text-center">
                <div className="space-y-2">
                  <div className="rounded-lg bg-primary/10 p-4 mx-auto w-fit">
                    <Network className="h-8 w-8 text-primary" />
                  </div>
                  <p className="text-sm font-medium">Network Traffic</p>
                  <p className="text-xs text-muted-foreground">Incoming packets</p>
                </div>
                <div className="flex items-center justify-center">
                  <div className="h-0.5 w-full bg-primary/30" />
                </div>
                <div className="space-y-2">
                  <div className="rounded-lg bg-primary/10 p-4 mx-auto w-fit">
                    <Eye className="h-8 w-8 text-primary" />
                  </div>
                  <p className="text-sm font-medium">Wireshark</p>
                  <p className="text-xs text-muted-foreground">Packet capture</p>
                </div>
                <div className="flex items-center justify-center">
                  <div className="h-0.5 w-full bg-primary/30" />
                </div>
                <div className="space-y-2">
                  <div className="rounded-lg bg-primary/10 p-4 mx-auto w-fit">
                    <Shield className="h-8 w-8 text-primary" />
                  </div>
                  <p className="text-sm font-medium">Snort IDS</p>
                  <p className="text-xs text-muted-foreground">Threat detection</p>
                </div>
              </div>
              <div className="flex justify-center my-4">
                <div className="w-0.5 h-8 bg-primary/30" />
              </div>
              <div className="text-center">
                <div className="rounded-lg bg-primary/10 p-4 mx-auto w-fit">
                  <BookOpen className="h-8 w-8 text-primary" />
                </div>
                <p className="text-sm font-medium mt-2">Dashboard Interface</p>
                <p className="text-xs text-muted-foreground">Monitoring & Analysis</p>
              </div>
            </div>
          </div>

          {/* Team */}
          <div className="glass-card rounded-xl p-6">
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              Project Team
            </h2>
            <div className="grid gap-4 md:grid-cols-3">
              {teamMembers.map((member) => (
                <div
                  key={member.name}
                  className="rounded-lg bg-secondary/30 p-4 hover:bg-secondary/50 transition-colors"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center">
                      <span className="text-lg font-bold text-primary">
                        {member.name.split(" ").map((n) => n[0]).join("")}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold">{member.name}</p>
                      <p className="text-xs text-muted-foreground">{member.role}</p>
                    </div>
                  </div>
                  <a
                    href={`mailto:${member.email}`}
                    className="flex items-center gap-2 text-sm text-primary hover:underline"
                  >
                    <Mail className="h-4 w-4" />
                    {member.email}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Resources */}
          <div className="glass-card rounded-xl p-6">
            <h2 className="text-xl font-semibold mb-6">Resources & References</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <a
                href="https://www.snort.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg bg-secondary/30 p-4 hover:bg-secondary/50 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <Shield className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Snort Official Documentation</p>
                    <p className="text-xs text-muted-foreground">snort.org</p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </a>
              <a
                href="https://www.wireshark.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg bg-secondary/30 p-4 hover:bg-secondary/50 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <Eye className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Wireshark Documentation</p>
                    <p className="text-xs text-muted-foreground">wireshark.org</p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </a>
              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg bg-secondary/30 p-4 hover:bg-secondary/50 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <Github className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Project Repository</p>
                    <p className="text-xs text-muted-foreground">Source code on GitHub</p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </a>
              <a
                href="https://flask.palletsprojects.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg bg-secondary/30 p-4 hover:bg-secondary/50 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <Network className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Flask Documentation</p>
                    <p className="text-xs text-muted-foreground">flask.palletsprojects.com</p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </a>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center text-sm text-muted-foreground py-4">
            <p>
              Network Intrusion Detection System - College Project
            </p>
            <p className="mt-1">
              Built with Next.js, Tailwind CSS, and Recharts
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
