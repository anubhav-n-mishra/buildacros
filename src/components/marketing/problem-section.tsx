"use client";

import { SectionWrapper } from "@/components/shared/section-wrapper";
import { AnimatedText } from "@/components/shared/animated-text";
import { AlertTriangle, Clock, DollarSign, Shuffle } from "lucide-react";

const problems = [
  {
    icon: Shuffle,
    title: "Fragmented Freelancers",
    description:
      "Juggling 5 freelancers who don't talk to each other, work in different time zones, and have zero accountability to your product vision.",
  },
  {
    icon: DollarSign,
    title: "Agency Black Holes",
    description:
      "Agencies that quote ₹15L, deliver in 6 months, and hand you a codebase so brittle it crumbles on the first scale attempt.",
  },
  {
    icon: Clock,
    title: "No Predictable Timeline",
    description:
      'Every project becomes an open-ended engagement. "Two more weeks" becomes the eternal refrain while your runway burns.',
  },
  {
    icon: AlertTriangle,
    title: "Zero System Thinking",
    description:
      "Most builders solve for features. Nobody architects for scale, maintainability, or your Series A due diligence.",
  },
];

export function ProblemSection() {
  return (
    <SectionWrapper className="py-24 md:py-32" id="problem">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <span className="text-xs text-accent tracking-wider uppercase font-medium">
            The Problem
          </span>
          <AnimatedText
            text="Most Tech Builders Are Broken by Design"
            as="h2"
            className="mt-3 text-3xl md:text-5xl font-bold tracking-tight"
          />
          <p className="mt-4 text-text-secondary text-lg leading-relaxed">
            Founders don&apos;t fail because of bad ideas. They fail because the
            execution layer is structurally flawed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {problems.map((problem, i) => (
            <SectionWrapper key={problem.title} delay={i * 0.1}>
              <div className="group relative p-8 rounded-2xl bg-bg-secondary/50 border border-border hover:border-accent/30 transition-all duration-300">
                <div className="flex items-start gap-5">
                  <div className="shrink-0 h-12 w-12 rounded-xl bg-red-500/10 flex items-center justify-center">
                    <problem.icon className="h-5 w-5 text-red-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-text-primary mb-2">
                      {problem.title}
                    </h3>
                    <p className="text-text-secondary leading-relaxed">
                      {problem.description}
                    </p>
                  </div>
                </div>
              </div>
            </SectionWrapper>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
