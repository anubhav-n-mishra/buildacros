"use client";

import { useConfiguratorStore } from "@/hooks/use-configurator";
import { CategoryStep } from "@/components/configurator/category-step";
import { TierStep } from "@/components/configurator/tier-step";
import { ModulesStep } from "@/components/configurator/modules-step";
import { SummaryStep } from "@/components/configurator/summary-step";
import { LiveSummaryPanel } from "@/components/configurator/live-summary-panel";

export default function ConfigurePage() {
  const { currentStep } = useConfiguratorStore();

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <CategoryStep />;
      case 2:
        return <TierStep />;
      case 3:
        return <ModulesStep />;
      case 4:
        return <SummaryStep />;
      default:
        return <CategoryStep />;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Main step content */}
      <div className="lg:col-span-2">{renderStep()}</div>

      {/* Live summary sidebar */}
      <div className="lg:col-span-1">
        <div className="lg:sticky lg:top-28">
          <LiveSummaryPanel />
        </div>
      </div>
    </div>
  );
}
