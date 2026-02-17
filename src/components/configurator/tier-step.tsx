"use client";

import { useConfiguratorStore } from "@/hooks/use-configurator";
import { getTiers } from "@/lib/engine/calculator";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

export function TierStep() {
  const { selection, setTier, nextStep, prevStep } = useConfiguratorStore();
  const tiers = getTiers();

  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">Choose your build tier</h2>
      <p className="text-text-secondary text-sm mb-8">
        The tier determines the depth, quality, and sophistication of your
        build. Higher tiers include more advanced features and architecture.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {tiers.map((tier) => {
          const isSelected = selection.tier === tier.id;
          return (
            <button
              key={tier.id}
              type="button"
              onClick={() => setTier(tier.id)}
              className={`relative text-left p-6 rounded-xl border transition-all duration-200 ${
                isSelected
                  ? "border-accent bg-accent/5 ring-1 ring-accent/20"
                  : "border-border bg-bg-secondary/30 hover:border-accent/30"
              }`}
            >
              {tier.recommended && (
                <Badge variant="accent" className="absolute -top-2.5 right-4">
                  Recommended
                </Badge>
              )}

              <div className="text-2xl font-bold text-text-primary mb-1">
                {tier.priceMultiplier}×
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">
                {tier.label}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed mb-4">
                {tier.description}
              </p>

              {isSelected && (
                <div className="flex items-center gap-1.5 text-sm text-accent">
                  <Check className="h-4 w-4" />
                  Selected
                </div>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-8 flex items-center justify-between">
        <Button variant="ghost" onClick={prevStep}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
        <Button
          onClick={nextStep}
          disabled={!selection.tier}
          glow={!!selection.tier}
        >
          Continue to Modules
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
