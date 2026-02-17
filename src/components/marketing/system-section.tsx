"use client";

import dynamic from "next/dynamic";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { AnimatedText } from "@/components/shared/animated-text";
import { Layers, Cpu, GitBranch, Shield, Zap, BarChart3 } from "lucide-react";

const ArchitectureScene = dynamic(
  () => import("@/components/three/architecture-scene"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[400px] md:h-[500px] bg-bg-secondary/30 rounded-2xl animate-pulse" />
    ),
  }
);

const principles = [
  {
    icon: Layers,
    title: "Modular Architecture",
    desc: "Every component is isolated, testable, and replaceable. No monolith nightmares.",
  },
  {
    icon: Cpu,
    title: "Structured Execution",
    desc: "Milestone-driven delivery with transparent tracking. Know exactly where your build stands.",
  },
  {
    icon: GitBranch,
    title: "Production-Grade CI/CD",
    desc: "Automated testing, staging environments, and deployment pipelines from day one.",
  },
  {
    icon: Shield,
    title: "Security-First",
    desc: "Auth, RLS, input validation, and security audits built into every layer.",
  },
  {
    icon: Zap,
    title: "Performance Obsessed",
    desc: "Lighthouse 95+, sub-second loads, optimized bundles. Speed is a feature.",
  },
  {
    icon: BarChart3,
    title: "Scale-Ready DNA",
    desc: "Designed for your Series A. Architecture that handles 100x growth without rewrites.",
  },
];

export function SystemSection() {
  return (
    <SectionWrapper className="py-24 md:py-32 bg-bg-secondary/30" id="system">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <span className="text-xs text-accent tracking-wider uppercase font-medium">
            The System
          </span>
          <AnimatedText
            text="This Is Not an Agency. It's an Execution Engine."
            as="h2"
            className="mt-3 text-3xl md:text-5xl font-bold tracking-tight"
          />
          <p className="mt-4 text-text-secondary text-lg leading-relaxed">
            Buildacros operates as a Structured Execution Platform — where every
            line of code, every architecture decision, and every deployment is
            governed by systems, not individuals.
          </p>
        </div>

        {/* 3D Architecture visualization */}
        <div className="mb-16">
          <ArchitectureScene />
        </div>

        {/* Principles grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {principles.map((p, i) => (
            <SectionWrapper key={p.title} delay={i * 0.08}>
              <div className="p-6 rounded-2xl bg-bg-primary/80 border border-border hover:border-accent/20 transition-all group">
                <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <p.icon className="h-5 w-5 text-accent" />
                </div>
                <h3 className="text-base font-semibold text-text-primary mb-2">
                  {p.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {p.desc}
                </p>
              </div>
            </SectionWrapper>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
