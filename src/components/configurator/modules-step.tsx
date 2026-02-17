"use client";

import { useConfiguratorStore } from "@/hooks/use-configurator";
import { getAvailableModules, resolveDependencies } from "@/lib/engine/calculator";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ArrowRight, Check, Link as LinkIcon } from "lucide-react";

export function ModulesStep() {
  const { selection, toggleModule, nextStep, prevStep, validationErrors } =
    useConfiguratorStore();

  const availableModules = getAvailableModules(selection.tier || "");

  const deps = selection.selectedModules.length > 0
    ? [...new Set(selection.selectedModules.flatMap((id) => resolveDependencies(id)))]
    : [];
  const autoDeps = deps.filter((d) => !selection.selectedModules.includes(d));

  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">Select your modules</h2>
      <p className="text-text-secondary text-sm mb-2">
        Pick the features and systems you need. Dependencies are auto-resolved.
      </p>
      {autoDeps.length > 0 && (
        <p className="text-xs text-accent mb-6 flex items-center gap-1">
          <LinkIcon className="h-3 w-3" />
          {autoDeps.length} dependent module(s) will be auto-included
        </p>
      )}

      {validationErrors.length > 0 && (
        <div className="mb-6 p-3 rounded-lg bg-red-500/10 border border-red-500/20">
          {validationErrors.map((err, i) => (
            <p key={i} className="text-sm text-red-400">
              Module &quot;{err.moduleId}&quot; requires &quot;{err.requires}&quot;
            </p>
          ))}
        </div>
      )}

      <div className="space-y-3">
        {availableModules.map((mod) => {
          const isSelected = selection.selectedModules.includes(mod.id);
          const isAutoDep = autoDeps.includes(mod.id);

          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => {
                if (!isAutoDep) {
                  toggleModule(mod.id);
                }
              }}
              disabled={isAutoDep}
              className={`w-full text-left p-5 rounded-xl border transition-all duration-200 ${
                isSelected || isAutoDep
                  ? "border-accent/40 bg-accent/5"
                  : "border-border bg-bg-secondary/30 hover:border-accent/20"
              } ${isAutoDep ? "cursor-default" : "cursor-pointer"}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-text-primary text-sm">
                      {mod.label}
                    </h3>
                    {isAutoDep && (
                      <Badge variant="accent">
                        <LinkIcon className="h-3 w-3 mr-1" />
                        Dependency
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {mod.description}
                  </p>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="text-xs text-text-muted">
                      {mod.timelineWeeks} week{mod.timelineWeeks !== 1 ? "s" : ""}
                    </span>
                    {mod.dependencies && mod.dependencies.length > 0 && (
                      <span className="text-xs text-text-muted">
                        Requires: {mod.dependencies.join(", ")}
                      </span>
                    )}
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="text-sm font-semibold text-text-primary">
                    ₹{(mod.basePrice / 100).toLocaleString("en-IN")}
                  </div>
                  <div
                    className={`mt-2 h-5 w-5 rounded border flex items-center justify-center ml-auto ${
                      isSelected || isAutoDep
                        ? "bg-accent border-accent"
                        : "border-border"
                    }`}
                  >
                    {(isSelected || isAutoDep) && (
                      <Check className="h-3 w-3 text-white" />
                    )}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {availableModules.length === 0 && (
        <div className="py-12 text-center text-text-muted">
          Please select a category and tier first.
        </div>
      )}

      <div className="mt-8 flex items-center justify-between">
        <Button variant="ghost" onClick={prevStep}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
        <Button
          onClick={nextStep}
          disabled={selection.selectedModules.length === 0}
          glow={selection.selectedModules.length > 0}
        >
          Review Summary
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
