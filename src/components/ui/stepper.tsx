"use client";

import { cn } from "@/lib/utils/cn";
import { Check } from "lucide-react";

interface StepperProps {
  steps: string[];
  currentStep: number;
  onStepClick?: (step: number) => void;
}

export function Stepper({ steps, currentStep, onStepClick }: StepperProps) {
  return (
    <div className="flex items-center gap-2">
      {steps.map((label, index) => {
        const step = index + 1;
        const isCompleted = step < currentStep;
        const isCurrent = step === currentStep;

        return (
          <div key={label} className="flex items-center gap-2">
            <button
              onClick={() => onStepClick?.(step)}
              disabled={!onStepClick || step > currentStep}
              className={cn(
                "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                isCompleted && "text-accent cursor-pointer",
                isCurrent && "text-text-primary bg-bg-tertiary border border-border",
                !isCompleted && !isCurrent && "text-text-tertiary cursor-default"
              )}
            >
              <span
                className={cn(
                  "flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold transition-all",
                  isCompleted && "bg-accent text-white",
                  isCurrent && "bg-accent/20 text-accent border border-accent",
                  !isCompleted && !isCurrent && "bg-bg-tertiary text-text-tertiary border border-border"
                )}
              >
                {isCompleted ? <Check className="w-3.5 h-3.5" /> : step}
              </span>
              <span className="hidden sm:inline">{label}</span>
            </button>
            {index < steps.length - 1 && (
              <div
                className={cn(
                  "w-8 h-px",
                  isCompleted ? "bg-accent" : "bg-border"
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
