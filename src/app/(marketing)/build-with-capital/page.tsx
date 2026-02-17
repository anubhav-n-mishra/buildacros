import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  CheckCircle2,
  SlidersHorizontal,
  Shield,
  Clock,
  Code2,
  MessageSquare,
  BarChart3,
} from "lucide-react";

const features = [
  {
    icon: SlidersHorizontal,
    title: "PYFP Configurator",
    desc: "Select your category, tier, and individual modules. See your price update in real time. No black-box quotes.",
  },
  {
    icon: Shield,
    title: "Milestone-Based Payments",
    desc: "Pay only as milestones are delivered and approved. Foundation → Core → Integration → Launch. Total transparency.",
  },
  {
    icon: Clock,
    title: "Predictable Timelines",
    desc: "Every module has a defined timeline. Your total project duration is calculated upfront — and we stick to it.",
  },
  {
    icon: Code2,
    title: "Production-Grade Code",
    desc: "TypeScript, CI/CD, automated testing, and security-first architecture. Built for scale from day one.",
  },
  {
    icon: MessageSquare,
    title: "Real-Time Dashboard",
    desc: "Track every milestone, share files, exchange messages, and manage changes from your personalized project hub.",
  },
  {
    icon: BarChart3,
    title: "Post-Launch Support",
    desc: "Bug fixes, performance monitoring, and 30 days of included support after your product goes live.",
  },
];

const tiers = [
  {
    name: "Starter",
    multiplier: "1×",
    desc: "Essential features, clean execution. Perfect for MVPs and first launches.",
    tag: null,
  },
  {
    name: "Growth",
    multiplier: "1.5×",
    desc: "Enhanced architecture, advanced features, and deeper integrations. Our most popular tier.",
    tag: "Recommended",
  },
  {
    name: "Advanced",
    multiplier: "2.2×",
    desc: "Enterprise-grade builds with premium architecture, advanced analytics, and dedicated support.",
    tag: null,
  },
];

export default function BuildWithCapitalPage() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <Badge variant="accent" className="mb-6">
            Build With Capital
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-6">
            Pay for Precision.
            <br />
            <span className="text-accent">Own the Outcome.</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-text-secondary leading-relaxed mb-10">
            Use our PYFP (Pick Your Features & Pay) configurator to design your
            exact build. Transparent modular pricing, milestone-based payments,
            and a production-ready product — delivered on schedule.
          </p>
          <Link href="/configure">
            <Button size="lg" glow className="text-base">
              Open Configurator
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-bg-secondary/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              How It Works
            </h2>
            <p className="text-text-secondary text-lg max-w-xl mx-auto">
              From configuration to launch in a structured, transparent process.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f) => (
              <div
                key={f.title}
                className="p-6 rounded-2xl bg-bg-primary border border-border hover:border-accent/20 transition-all group"
              >
                <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <f.icon className="h-5 w-5 text-accent" />
                </div>
                <h3 className="text-base font-semibold text-text-primary mb-2">
                  {f.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tiers */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Choose Your Tier
            </h2>
            <p className="text-text-secondary text-lg max-w-xl mx-auto">
              Every project starts with a category and tier. The tier defines the
              depth and sophistication of your build.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`relative p-8 rounded-2xl border transition-all ${
                  tier.tag
                    ? "border-accent/40 bg-accent/5"
                    : "border-border bg-bg-secondary/30"
                }`}
              >
                {tier.tag && (
                  <Badge variant="accent" className="absolute -top-3 right-6">
                    {tier.tag}
                  </Badge>
                )}
                <div className="text-3xl font-bold text-text-primary mb-1">
                  {tier.multiplier}
                </div>
                <h3 className="text-xl font-semibold text-text-primary mb-3">
                  {tier.name}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {tier.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="py-20 bg-bg-secondary/30">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-12 text-center">
            Every Build Includes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              "Full source code ownership",
              "Production deployment on your infrastructure",
              "CI/CD pipeline with automated testing",
              "Security audit and vulnerability scan",
              "Performance optimization (Lighthouse 95+)",
              "30-day post-launch bug fix warranty",
              "Documentation & handoff package",
              "Real-time dashboard access throughout",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 p-4 rounded-lg bg-bg-primary/50">
                <CheckCircle2 className="h-5 w-5 text-accent shrink-0" />
                <span className="text-sm text-text-primary">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Configure Your Build Now
          </h2>
          <p className="text-text-secondary text-lg mb-8">
            No commitment required. Explore categories, tiers, and modules
            freely. Pay only when you&apos;re ready.
          </p>
          <Link href="/configure">
            <Button size="lg" glow className="text-base">
              Start Configuring
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
