import type { Category, Tier, Module, Quote, MilestoneEstimate, Installment, ConfigSelection } from "@/types/configurator";
import pricingData from "@/lib/config/pricing.json";
import { PREPAY_DISCOUNT } from "@/lib/utils/constants";

export function getCategories(): Category[] {
  return pricingData.categories as Category[];
}

export function getTiers(): Tier[] {
  return pricingData.tiers as Tier[];
}

export function getModules(): Module[] {
  return pricingData.modules as Module[];
}

export function getAvailableModules(tierId: string): Module[] {
  return getModules().filter((m) => m.tierAvailability.includes(tierId));
}

export function resolveDependencies(moduleId: string): string[] {
  const modules = getModules();
  const visited = new Set<string>();

  function resolve(id: string) {
    if (visited.has(id)) return;
    visited.add(id);
    const mod = modules.find((m) => m.id === id);
    if (mod) {
      mod.dependencies.forEach(resolve);
    }
  }

  resolve(moduleId);
  visited.delete(moduleId); // remove self
  return Array.from(visited);
}

export function validateSelection(
  selectedIds: string[],
  tierId: string
): { valid: boolean; missingDeps: { moduleId: string; requires: string }[] } {
  const available = getAvailableModules(tierId);
  const availableIds = new Set(available.map((m) => m.id));
  const selectedSet = new Set(selectedIds);
  const missingDeps: { moduleId: string; requires: string }[] = [];

  for (const id of selectedIds) {
    if (!availableIds.has(id)) continue;
    const mod = available.find((m) => m.id === id);
    if (mod) {
      for (const dep of mod.dependencies) {
        if (!selectedSet.has(dep)) {
          missingDeps.push({ moduleId: id, requires: dep });
        }
      }
    }
  }

  return { valid: missingDeps.length === 0, missingDeps };
}

export function calculateQuote(selection: ConfigSelection): Quote | null {
  if (!selection.category || !selection.tier) return null;

  const tier = getTiers().find((t) => t.id === selection.tier);
  const allModules = getModules();
  if (!tier) return null;

  const selectedModules = allModules.filter((m) =>
    selection.selectedModules.includes(m.id)
  );

  // Calculate subtotal from module base prices
  const subtotal = selectedModules.reduce((sum, m) => sum + m.basePrice, 0);

  // Apply tier multiplier
  const adjustedTotal = Math.round(subtotal * tier.priceMultiplier);

  // Prepay discount
  const prepayDiscount = Math.round(adjustedTotal * PREPAY_DISCOUNT);
  const prepayTotal = adjustedTotal - prepayDiscount;

  // Estimate timeline (parallelization: overlapping modules reduce total)
  const baseWeeks = selectedModules.reduce((max, m) => Math.max(max, m.timelineWeeks), 0);
  const additionalWeeks = selectedModules
    .sort((a, b) => b.timelineWeeks - a.timelineWeeks)
    .slice(1)
    .reduce((sum, m) => sum + Math.ceil(m.timelineWeeks * 0.5), 0);
  const estimatedWeeks = Math.round(
    (baseWeeks + additionalWeeks) * tier.timelineMultiplier
  );

  // Generate milestones
  const milestones = generateMilestones(selectedModules, adjustedTotal, estimatedWeeks);

  // Generate installments from milestones
  const installments: Installment[] = milestones.map((m, i) => ({
    label: m.title,
    amount: m.amount,
    dueDescription: i === 0 ? "Due on project start" : `Due at week ${milestones.slice(0, i).reduce((s, ms) => s + ms.weeks, 0)}`,
  }));

  return {
    subtotal,
    tierMultiplier: tier.priceMultiplier,
    adjustedTotal,
    prepayDiscount,
    prepayTotal,
    estimatedWeeks,
    milestones,
    installments,
  };
}

function generateMilestones(
  modules: Module[],
  totalPrice: number,
  totalWeeks: number
): MilestoneEstimate[] {
  if (modules.length === 0) return [];

  const milestones: MilestoneEstimate[] = [
    {
      title: "Foundation & Architecture",
      description: "Project setup, architecture design, core infrastructure deployment",
      weeks: Math.max(1, Math.round(totalWeeks * 0.15)),
      amount: Math.round(totalPrice * 0.25),
    },
    {
      title: "Core Development",
      description: `Implementation of primary modules: ${modules.slice(0, 3).map((m) => m.label).join(", ")}`,
      weeks: Math.max(2, Math.round(totalWeeks * 0.35)),
      amount: Math.round(totalPrice * 0.35),
    },
    {
      title: "Integration & Testing",
      description: "Module integration, end-to-end testing, performance optimization",
      weeks: Math.max(1, Math.round(totalWeeks * 0.25)),
      amount: Math.round(totalPrice * 0.25),
    },
    {
      title: "Launch & Handoff",
      description: "Deployment, documentation, training, and post-launch support period",
      weeks: Math.max(1, Math.round(totalWeeks * 0.25)),
      amount: totalPrice - Math.round(totalPrice * 0.25) - Math.round(totalPrice * 0.35) - Math.round(totalPrice * 0.25),
    },
  ];

  return milestones;
}
