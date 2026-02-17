"use client";

import { useConfiguratorStore } from "@/hooks/use-configurator";
import { getCategories } from "@/lib/engine/calculator";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";

export function CategoryStep() {
  const { selection, setCategory, nextStep } = useConfiguratorStore();
  const categories = getCategories();

  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">What are you building?</h2>
      <p className="text-text-secondary text-sm mb-8">
        Select the category that best describes your project.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {categories.map((cat) => {
          const isSelected = selection.category === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`text-left p-6 rounded-xl border transition-all duration-200 ${
                isSelected
                  ? "border-accent bg-accent/5 ring-1 ring-accent/20"
                  : "border-border bg-bg-secondary/30 hover:border-accent/30"
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-semibold text-text-primary">{cat.label}</h3>
                {isSelected && <Badge variant="accent">Selected</Badge>}
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">
                {cat.description}
              </p>
            </button>
          );
        })}
      </div>

      <div className="mt-8 flex justify-end">
        <Button
          onClick={nextStep}
          disabled={!selection.category}
          glow={!!selection.category}
        >
          Continue to Tier
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
