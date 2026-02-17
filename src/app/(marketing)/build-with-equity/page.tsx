import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  CheckCircle2,
  XCircle,
  Handshake,
  Target,
  Users,
  Lightbulb,
  TrendingUp,
  Clock,
} from "lucide-react";

const criteria = [
  {
    icon: Lightbulb,
    title: "Validated Problem",
    desc: "You have evidence — customer interviews, waitlists, letters of intent — that real people need what you're building.",
  },
  {
    icon: Target,
    title: "Clear Market Thesis",
    desc: "You can articulate why now, why you, and why this specific approach wins in a competitive landscape.",
  },
  {
    icon: Users,
    title: "Committed Founder(s)",
    desc: "Full-time or near full-time commitment. We invest engineering — we expect you to invest everything else.",
  },
  {
    icon: TrendingUp,
    title: "Scalable Vision",
    desc: "We look for ideas with venture-scale potential. The product should be the competitive moat, not a commodity.",
  },
];

const process = [
  {
    step: "01",
    title: "Apply",
    desc: "Submit your application with your vision, market thesis, team background, and what you need built.",
    timeline: "5 minutes",
  },
  {
    step: "02",
    title: "Deep Dive",
    desc: "If selected, we do a 60-minute deep dive on your concept, market, and technical requirements.",
    timeline: "1 week",
  },
  {
    step: "03",
    title: "Term Sheet",
    desc: "We propose equity terms, scope, timeline, and engagement structure. Transparent and founder-friendly.",
    timeline: "3-5 days",
  },
  {
    step: "04",
    title: "Build Together",
    desc: "We begin execution as your technical co-founder. Same structured process, same production-grade output.",
    timeline: "Ongoing",
  },
];

const goodFit = [
  "Pre-seed or seed-stage founders",
  "Technical product at the core of the business",
  "Willingness to collaborate deeply on product",
  "Long-term vision, not quick flips",
];

const notFit = [
  "Looking for free development work",
  "No evidence of market demand",
  "Unwilling to commit equity fairly",
  "Service businesses without tech leverage",
];

export default function BuildWithEquityPage() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <Badge variant="success" className="mb-6">
            Build With Equity
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-6">
            We Invest Engineering.
            <br />
            <span className="text-emerald-400">You Bring the Vision.</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-text-secondary leading-relaxed mb-4">
            For exceptional founders with validated concepts. We become your
            technical co-founder — investing our full execution capacity in
            exchange for equity. Not a handout. A partnership.
          </p>
          <p className="text-sm text-text-muted mb-10">
            Highly selective — we accept 3-5 partnerships per quarter.
          </p>
          <Link href="/apply">
            <Button size="lg" className="text-base bg-emerald-600 hover:bg-emerald-700">
              Apply for Partnership
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* What we look for */}
      <section className="py-20 bg-bg-secondary/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              What We Look For
            </h2>
            <p className="text-text-secondary text-lg max-w-xl mx-auto">
              We&apos;re not looking for ideas. We&apos;re looking for founders who have
              done the work.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {criteria.map((c) => (
              <div
                key={c.title}
                className="p-6 rounded-2xl bg-bg-primary border border-border hover:border-emerald-500/20 transition-all group"
              >
                <div className="h-10 w-10 rounded-lg bg-emerald-500/10 flex items-center justify-center mb-4 group-hover:bg-emerald-500/20 transition-colors">
                  <c.icon className="h-5 w-5 text-emerald-400" />
                </div>
                <h3 className="text-base font-semibold text-text-primary mb-2">
                  {c.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {c.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              The Process
            </h2>
            <p className="text-text-secondary text-lg max-w-xl mx-auto">
              Structured, respectful, and designed for speed.
            </p>
          </div>

          <div className="space-y-8">
            {process.map((p, i) => (
              <div key={p.step} className="flex gap-6 items-start">
                <div className="shrink-0 h-12 w-12 rounded-full border-2 border-emerald-500/30 flex items-center justify-center">
                  <span className="text-sm font-mono text-emerald-400">
                    {p.step}
                  </span>
                </div>
                <div className="flex-1 pb-8 border-b border-border last:border-0">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-text-primary">
                      {p.title}
                    </h3>
                    <div className="flex items-center gap-1 text-xs text-text-muted">
                      <Clock className="h-3 w-3" />
                      {p.timeline}
                    </div>
                  </div>
                  <p className="text-text-secondary leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Good Fit / Not a Fit */}
      <section className="py-20 bg-bg-secondary/30">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-12 text-center">
            Is This Right for You?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 rounded-2xl bg-bg-primary border border-emerald-500/20">
              <h3 className="text-lg font-semibold text-emerald-400 mb-6 flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5" />
                Good Fit
              </h3>
              <ul className="space-y-4">
                {goodFit.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                    <span className="text-sm text-text-secondary">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-8 rounded-2xl bg-bg-primary border border-red-500/20">
              <h3 className="text-lg font-semibold text-red-400 mb-6 flex items-center gap-2">
                <XCircle className="h-5 w-5" />
                Not the Right Fit
              </h3>
              <ul className="space-y-4">
                {notFit.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <XCircle className="h-4 w-4 text-red-400 shrink-0" />
                    <span className="text-sm text-text-secondary">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <Handshake className="h-12 w-12 text-emerald-400 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Let&apos;s Build Something Extraordinary
          </h2>
          <p className="text-text-secondary text-lg mb-8">
            If you believe your vision deserves world-class engineering, we want
            to hear from you.
          </p>
          <Link href="/apply">
            <Button size="lg" className="text-base bg-emerald-600 hover:bg-emerald-700">
              Submit Your Application
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
