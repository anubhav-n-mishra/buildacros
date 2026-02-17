"use client";

import { useConfiguratorStore } from "@/hooks/use-configurator";
import { getCategories, getTiers } from "@/lib/engine/calculator";

export function LiveSummaryPanel() {
  const { selection, quote } = useConfiguratorStore();

  const categories = getCategories();
  const tiers = getTiers();

  const category = categories.find((c) => c.id === selection.category);
  const tier = tiers.find((t) => t.id === selection.tier);

  return (
    <div className="rounded-xl border border-border bg-bg-secondary/30 p-6">
      <h3 className="text-sm font-medium text-text-muted uppercase tracking-wider mb-6">
        Live Summary
      </h3>

      <div className="space-y-4">
        {/* Category */}
        <div className="flex justify-between text-sm">
          <span className="text-text-muted">Category</span>
          <span className="text-text-primary font-medium">
            {category?.label ?? "—"}
          </span>
        </div>

        {/* Tier */}
        <div className="flex justify-between text-sm">
          <span className="text-text-muted">Tier</span>
          <span className="text-text-primary font-medium">
            {tier ? `${tier.label} (${tier.priceMultiplier}×)` : "—"}
          </span>
        </div>

        {/* Modules */}
        <div className="flex justify-between text-sm">
          <span className="text-text-muted">Modules</span>
          <span className="text-text-primary font-medium">
            {selection.selectedModules.length > 0
              ? `${selection.selectedModules.length} selected`
              : "—"}
          </span>
        </div>

        <div className="h-px bg-border my-2" />

        {/* Timeline */}
        {quote && (
          <div className="flex justify-between text-sm">
            <span className="text-text-muted">Timeline</span>
            <span className="text-text-primary font-medium">
              {quote.estimatedWeeks} weeks
            </span>
          </div>
        )}

        {/* Pricing */}
        {quote ? (
          <>
            <div className="flex justify-between text-sm">
              <span className="text-text-muted">Subtotal</span>
              <span className="text-text-secondary">
                ₹{(quote.subtotal / 100).toLocaleString("en-IN")}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-text-muted">After tier</span>
              <span className="text-text-secondary">
                ₹{(quote.adjustedTotal / 100).toLocaleString("en-IN")}
              </span>
            </div>
            <div className="h-px bg-border my-2" />
            <div className="flex justify-between text-sm">
              <span className="text-text-muted">Prepay (−10%)</span>
              <span className="text-emerald-400 font-medium">
                ₹{(quote.prepayTotal / 100).toLocaleString("en-IN")}
              </span>
            </div>
            <div className="flex justify-between text-base font-semibold mt-2">
              <span className="text-text-primary">Total</span>
              <span className="text-accent">
                ₹{(quote.adjustedTotal / 100).toLocaleString("en-IN")}
              </span>
            </div>
          </>
        ) : (
          <div className="py-4 text-center text-xs text-text-muted">
            Configure your build to see pricing
          </div>
        )}
      </div>

      {/* Milestones preview */}
      {quote && quote.milestones.length > 0 && (
        <div className="mt-6 pt-6 border-t border-border">
          <h4 className="text-xs font-medium text-text-muted uppercase tracking-wider mb-3">
            Payment Schedule
          </h4>
          <div className="space-y-2">
            {quote.milestones.map((ms, i) => (
              <div key={i} className="flex justify-between text-xs">
                <span className="text-text-secondary">{ms.title}</span>
                <span className="text-text-muted">
                  ₹{(ms.amount / 100).toLocaleString("en-IN")}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
