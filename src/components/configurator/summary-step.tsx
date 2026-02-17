"use client";

import { useConfiguratorStore } from "@/hooks/use-configurator";
import {
  getCategories,
  getTiers,
  getModules,
} from "@/lib/engine/calculator";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, CreditCard, CheckCircle2, Calendar, DollarSign } from "lucide-react";
import Link from "next/link";

export function SummaryStep() {
  const { selection, prevStep, quote } = useConfiguratorStore();

  const categories = getCategories();
  const tiers = getTiers();
  const allModules = getModules();

  const category = categories.find((c) => c.id === selection.category);
  const tier = tiers.find((t) => t.id === selection.tier);
  const selectedModules = allModules.filter((m) =>
    selection.selectedModules.includes(m.id)
  );

  if (!quote || !category || !tier) {
    return (
      <div className="py-12 text-center">
        <p className="text-text-muted mb-4">
          Please complete all previous steps first.
        </p>
        <Button variant="ghost" onClick={prevStep}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Go Back
        </Button>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">Review your build</h2>
      <p className="text-text-secondary text-sm mb-8">
        Everything looks good? Proceed to checkout to start your project.
      </p>

      {/* Configuration summary */}
      <div className="space-y-6">
        {/* Category & Tier */}
        <div className="p-6 rounded-xl border border-border bg-bg-secondary/30">
          <h3 className="text-sm font-medium text-text-muted mb-4 uppercase tracking-wider">
            Configuration
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-text-muted">Category</p>
              <p className="text-sm font-medium text-text-primary mt-0.5">
                {category.label}
              </p>
            </div>
            <div>
              <p className="text-xs text-text-muted">Tier</p>
              <p className="text-sm font-medium text-text-primary mt-0.5">
                {tier.label}{" "}
                <span className="text-accent">({tier.priceMultiplier}×)</span>
              </p>
            </div>
          </div>
        </div>

        {/* Selected modules */}
        <div className="p-6 rounded-xl border border-border bg-bg-secondary/30">
          <h3 className="text-sm font-medium text-text-muted mb-4 uppercase tracking-wider">
            Modules ({selectedModules.length})
          </h3>
          <div className="space-y-3">
            {selectedModules.map((mod) => (
              <div
                key={mod.id}
                className="flex items-center justify-between text-sm"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-accent shrink-0" />
                  <span className="text-text-primary">{mod.label}</span>
                </div>
                <span className="text-text-secondary">
                  ₹{(mod.basePrice / 100).toLocaleString("en-IN")}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="p-6 rounded-xl border border-border bg-bg-secondary/30">
          <h3 className="text-sm font-medium text-text-muted mb-4 uppercase tracking-wider flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            Milestones
          </h3>
          <div className="space-y-3">
            {quote.milestones.map((ms, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <div>
                  <span className="text-text-primary">{ms.title}</span>
                  <span className="text-text-muted ml-2">
                    ({ms.weeks} week{ms.weeks !== 1 ? "s" : ""})
                  </span>
                </div>
                <span className="text-text-secondary">
                  ₹{(ms.amount / 100).toLocaleString("en-IN")}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing summary */}
        <div className="p-6 rounded-xl border border-accent/30 bg-accent/5">
          <h3 className="text-sm font-medium text-text-muted mb-4 uppercase tracking-wider flex items-center gap-2">
            <DollarSign className="h-4 w-4" />
            Pricing
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-text-secondary">Base subtotal</span>
              <span className="text-text-primary">
                ₹{(quote.subtotal / 100).toLocaleString("en-IN")}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-secondary">
                Tier multiplier ({tier.priceMultiplier}×)
              </span>
              <span className="text-text-primary">
                ₹{(quote.adjustedTotal / 100).toLocaleString("en-IN")}
              </span>
            </div>
            <div className="border-t border-border pt-2 mt-2">
              <div className="flex justify-between">
                <span className="text-text-secondary">
                  Prepay discount (10%)
                </span>
                <span className="text-emerald-400">
                  -₹{(quote.prepayDiscount / 100).toLocaleString("en-IN")}
                </span>
              </div>
            </div>
            <div className="border-t border-accent/20 pt-3 mt-3">
              <div className="flex justify-between text-base font-semibold">
                <span className="text-text-primary">Prepay Total</span>
                <span className="text-accent">
                  ₹{(quote.prepayTotal / 100).toLocaleString("en-IN")}
                </span>
              </div>
            </div>
          </div>
          <p className="text-xs text-text-muted mt-4">
            Or pay milestone-by-milestone at ₹
            {(quote.adjustedTotal / 100).toLocaleString("en-IN")} total.
          </p>
        </div>

        {/* Timeline estimate */}
        <div className="flex items-center gap-2 text-sm text-text-secondary">
          <Calendar className="h-4 w-4 text-accent" />
          Estimated delivery:{" "}
          <span className="text-text-primary font-medium">
            {quote.estimatedWeeks} weeks
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-10 flex items-center justify-between">
        <Button variant="ghost" onClick={prevStep}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
        <div className="flex items-center gap-3">
          <Link href="/login?redirect=/configure/checkout">
            <Button size="lg" glow>
              <CreditCard className="mr-2 h-4 w-4" />
              Proceed to Checkout
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
