"use client";

import { useConfiguratorStore } from "@/hooks/use-configurator";
import { Stepper } from "@/components/ui/stepper";

const steps = ["Category", "Tier", "Modules", "Summary"];

export default function ConfigureLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { currentStep } = useConfiguratorStore();

  return (
    <div className="min-h-screen bg-bg-primary pt-20">
      <div className="mx-auto max-w-7xl px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">
            Configure Your Build
          </h1>
          <p className="text-text-secondary">
            Select your category, tier, and modules. See real-time pricing as you
            go.
          </p>
        </div>

        {/* Stepper */}
        <div className="mb-10 max-w-2xl">
          <Stepper steps={steps} currentStep={currentStep} />
        </div>

        {/* Content */}
        {children}
      </div>
    </div>
  );
}
