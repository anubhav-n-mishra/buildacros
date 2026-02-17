"use client";

import { SectionWrapper } from "@/components/shared/section-wrapper";
import { AnimatedText } from "@/components/shared/animated-text";
import { Card } from "@/components/ui/card";
import {
  SlidersHorizontal,
  Eye,
  CreditCard,
  Rocket,
} from "lucide-react";

const steps = [
  {
    step: "01",
    icon: SlidersHorizontal,
    title: "Configure",
    description:
      "Choose your category, pick a tier, and select the modules that match your vision. Real-time pricing updates as you build.",
  },
  {
    step: "02",
    icon: Eye,
    title: "Review",
    description:
      "See your complete quote — timeline, milestones, deliverables, and payment schedule. No surprises. No hidden costs.",
  },
  {
    step: "03",
    icon: CreditCard,
    title: "Pay & Kickoff",
    description:
      "Secure checkout with Stripe or Razorpay. Your project spins up immediately with a dedicated dashboard and timeline.",
  },
  {
    step: "04",
    icon: Rocket,
    title: "Track & Launch",
    description:
      "Real-time milestone tracking, file sharing, messaging, and change management. Watch your product come to life.",
  },
];

export function PlatformPreviewSection() {
  return (
    <SectionWrapper className="py-24 md:py-32 bg-bg-secondary/30" id="platform">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <span className="text-xs text-accent tracking-wider uppercase font-medium">
            The Platform
          </span>
          <AnimatedText
            text="From Configuration to Launch in 4 Steps"
            as="h2"
            className="mt-3 text-3xl md:text-5xl font-bold tracking-tight"
          />
          <p className="mt-4 text-text-secondary text-lg leading-relaxed">
            Our PYFP Configurator turns the chaotic process of software
            procurement into a structured, transparent experience.
          </p>
        </div>

        {/* Steps */}
        <div className="relative grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-16 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-accent/0 via-accent/30 to-accent/0" />

          {steps.map((step, i) => (
            <SectionWrapper key={step.step} delay={i * 0.12}>
              <div className="relative text-center">
                {/* Step number circle */}
                <div className="mx-auto mb-6 h-14 w-14 rounded-full bg-bg-primary border-2 border-accent/30 flex items-center justify-center relative z-10">
                  <step.icon className="h-5 w-5 text-accent" />
                </div>

                <span className="text-xs text-accent font-mono tracking-wider">
                  STEP {step.step}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-text-primary">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                  {step.description}
                </p>
              </div>
            </SectionWrapper>
          ))}
        </div>

        {/* Configurator Preview Mock */}
        <SectionWrapper delay={0.3} className="mt-16">
          <div className="rounded-2xl border border-border bg-bg-primary/80 overflow-hidden">
            {/* Mock browser bar */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-bg-secondary/50">
              <div className="flex gap-1.5">
                <div className="h-3 w-3 rounded-full bg-red-500/50" />
                <div className="h-3 w-3 rounded-full bg-yellow-500/50" />
                <div className="h-3 w-3 rounded-full bg-green-500/50" />
              </div>
              <div className="flex-1 ml-4">
                <div className="mx-auto max-w-md h-6 rounded-md bg-bg-primary/80 border border-border flex items-center px-3">
                  <span className="text-xs text-text-muted font-mono">
                    buildacros.com/configure
                  </span>
                </div>
              </div>
            </div>

            {/* Mock configurator UI */}
            <div className="p-8 md:p-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Categories */}
                <div className="space-y-3">
                  <span className="text-xs text-text-muted tracking-wider uppercase">
                    Category
                  </span>
                  {["Business Website", "E-Commerce", "SaaS MVP", "Internal Tool"].map(
                    (cat, i) => (
                      <div
                        key={cat}
                        className={`p-3 rounded-lg border text-sm ${
                          i === 2
                            ? "border-accent/50 bg-accent/5 text-accent"
                            : "border-border text-text-secondary"
                        }`}
                      >
                        {cat}
                      </div>
                    )
                  )}
                </div>

                {/* Tiers */}
                <div className="space-y-3">
                  <span className="text-xs text-text-muted tracking-wider uppercase">
                    Tier
                  </span>
                  {["Starter", "Growth", "Advanced"].map((tier, i) => (
                    <div
                      key={tier}
                      className={`p-3 rounded-lg border text-sm ${
                        i === 1
                          ? "border-accent/50 bg-accent/5 text-accent"
                          : "border-border text-text-secondary"
                      }`}
                    >
                      {tier}
                      {i === 1 && (
                        <span className="ml-2 text-xs text-accent/70">Recommended</span>
                      )}
                    </div>
                  ))}
                </div>

                {/* Summary */}
                <div className="space-y-3">
                  <span className="text-xs text-text-muted tracking-wider uppercase">
                    Live Summary
                  </span>
                  <div className="p-4 rounded-lg border border-border bg-bg-secondary/30 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-text-muted">Category</span>
                      <span className="text-text-primary">SaaS MVP</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-text-muted">Tier</span>
                      <span className="text-accent">Growth (1.5×)</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-text-muted">Modules</span>
                      <span className="text-text-primary">4 selected</span>
                    </div>
                    <div className="border-t border-border pt-2 mt-2">
                      <div className="flex justify-between text-sm font-semibold">
                        <span className="text-text-primary">Total</span>
                        <span className="text-accent">₹4,50,000</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SectionWrapper>
      </div>
    </SectionWrapper>
  );
}
