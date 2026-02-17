"use client";

import Link from "next/link";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-24 md:py-32 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="h-[600px] w-[600px] rounded-full bg-accent/5 blur-[120px]" />
      </div>

      {/* Grid overlay */}
      <div className="grid-background absolute inset-0 opacity-30" />

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]">
            Ready to Build Something
            <br />
            <span className="text-accent">That Actually Matters?</span>
          </h2>

          <p className="mt-6 text-text-secondary text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            Stop compromising on your tech stack. Start building with a system
            designed for founders who think in architectures.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/configure">
              <Button size="lg" glow className="text-base min-w-[220px]">
                Configure Your Build
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/build-with-equity">
              <Button variant="secondary" size="lg" className="text-base min-w-[220px]">
                Explore Equity Path
              </Button>
            </Link>
          </div>

          <p className="mt-8 text-sm text-text-muted">
            No commitment required. Configure freely. Pay only when you&apos;re ready.
          </p>
        </motion.div>
      </div>

      {/* Bottom fade into footer */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-bg-primary to-transparent" />
    </section>
  );
}
