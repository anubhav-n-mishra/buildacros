"use client";

import Link from "next/link";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { AnimatedText } from "@/components/shared/animated-text";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Banknote,
  Handshake,
  CheckCircle2,
} from "lucide-react";

const paths = [
  {
    id: "capital",
    badge: "Pay & Build",
    title: "Build With Capital",
    tagline: "Pay for precision. Own the outcome.",
    description:
      "Use our PYFP (Pick Your Features & Pay) configurator to select exactly what you need. Transparent pricing, milestone-based payments, and a production-ready product delivered on schedule.",
    icon: Banknote,
    features: [
      "Transparent modular pricing",
      "Milestone-based payments",
      "Full source code ownership",
      "Post-launch support included",
    ],
    cta: "Configure Your Build",
    href: "/configure",
    color: "text-accent",
    bgColor: "bg-accent/5",
    borderColor: "border-accent/20 hover:border-accent/40",
  },
  {
    id: "equity",
    badge: "Partner & Build",
    title: "Build With Equity",
    tagline: "We invest our engineering. You bring the vision.",
    description:
      "For exceptional founders with validated concepts. We become your technical co-founder — investing our execution capacity in exchange for equity. Not a handout. A partnership.",
    icon: Handshake,
    features: [
      "Zero upfront cost",
      "Technical co-founder level engagement",
      "Equity-based partnership",
      "Selective — 3-5 per quarter",
    ],
    cta: "Apply for Partnership",
    href: "/build-with-equity",
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/5",
    borderColor: "border-emerald-500/20 hover:border-emerald-500/40",
  },
];

export function TwoPathsSection() {
  return (
    <SectionWrapper className="py-24 md:py-32" id="paths">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <span className="text-xs text-accent tracking-wider uppercase font-medium">
            Two Paths
          </span>
          <AnimatedText
            text="Choose How You Build"
            as="h2"
            className="mt-3 text-3xl md:text-5xl font-bold tracking-tight"
          />
          <p className="mt-4 text-text-secondary text-lg leading-relaxed">
            Whether you&apos;re funded and ready to execute, or pre-revenue with an
            extraordinary vision — there&apos;s a structured path for you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {paths.map((path, i) => (
            <SectionWrapper key={path.id} delay={i * 0.15}>
              <div
                className={`relative p-8 md:p-10 rounded-2xl bg-bg-secondary/50 border ${path.borderColor} transition-all duration-300 h-full flex flex-col`}
              >
                <Badge variant={path.id === "capital" ? "accent" : "success"} className="w-fit mb-6">
                  {path.badge}
                </Badge>

                <div className={`h-12 w-12 rounded-xl ${path.bgColor} flex items-center justify-center mb-6`}>
                  <path.icon className={`h-6 w-6 ${path.color}`} />
                </div>

                <h3 className="text-2xl font-bold text-text-primary mb-2">
                  {path.title}
                </h3>
                <p className={`text-sm ${path.color} font-medium mb-4`}>
                  {path.tagline}
                </p>
                <p className="text-text-secondary leading-relaxed mb-8">
                  {path.description}
                </p>

                <ul className="space-y-3 mb-8 flex-1">
                  {path.features.map((f) => (
                    <li key={f} className="flex items-center gap-3">
                      <CheckCircle2 className={`h-4 w-4 shrink-0 ${path.color}`} />
                      <span className="text-sm text-text-secondary">{f}</span>
                    </li>
                  ))}
                </ul>

                <Link href={path.href}>
                  <Button
                    variant={path.id === "capital" ? "primary" : "secondary"}
                    className="w-full"
                    glow={path.id === "capital"}
                  >
                    {path.cta}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </SectionWrapper>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
