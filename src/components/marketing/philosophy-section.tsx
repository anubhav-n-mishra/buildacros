"use client";

import { SectionWrapper } from "@/components/shared/section-wrapper";
import { AnimatedText, FadeLine } from "@/components/shared/animated-text";

const beliefs = [
  {
    number: "01",
    title: "Software is infrastructure, not decoration.",
    body: "Every line of code should serve the business model. We don't build features — we build systems that compound.",
  },
  {
    number: "02",
    title: "Execution without a system is just improvisation.",
    body: "We operate with the discipline of a production line and the precision of an engineering firm. Every project follows the same rigorous process.",
  },
  {
    number: "03",
    title: "Transparency is not optional.",
    body: "Real-time dashboards. Milestone tracking. Payment visibility. You should never have to ask 'where does my project stand?'.",
  },
  {
    number: "04",
    title: "We build for the founder who thinks in systems.",
    body: "Not for the one who wants a pretty landing page. For the one who wants a platform that scales, survives due diligence, and becomes a competitive moat.",
  },
];

export function PhilosophySection() {
  return (
    <SectionWrapper className="py-24 md:py-32" id="philosophy">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left — Statement */}
          <div className="lg:sticky lg:top-32">
            <span className="text-xs text-accent tracking-wider uppercase font-medium">
              Philosophy
            </span>
            <AnimatedText
              text="What We Believe"
              as="h2"
              className="mt-3 text-3xl md:text-5xl font-bold tracking-tight"
            />
            <FadeLine delay={0.3}>
              <p className="mt-6 text-text-secondary text-lg leading-relaxed">
                Buildacros exists at the intersection of venture thinking and
                engineering excellence. We don&apos;t just deliver code — we deliver
                conviction in what&apos;s being built.
              </p>
            </FadeLine>

            {/* Accent line */}
            <div className="mt-8 h-px w-24 bg-gradient-to-r from-accent to-transparent" />
          </div>

          {/* Right — Beliefs */}
          <div className="space-y-10">
            {beliefs.map((belief, i) => (
              <SectionWrapper key={belief.number} delay={i * 0.1}>
                <div className="group">
                  <div className="flex items-start gap-5">
                    <span className="shrink-0 text-sm font-mono text-accent/50 pt-1">
                      {belief.number}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-text-primary group-hover:text-accent transition-colors">
                        {belief.title}
                      </h3>
                      <p className="mt-2 text-text-secondary leading-relaxed">
                        {belief.body}
                      </p>
                    </div>
                  </div>
                  {i < beliefs.length - 1 && (
                    <div className="mt-10 h-px bg-border" />
                  )}
                </div>
              </SectionWrapper>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
