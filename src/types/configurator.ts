export interface Category {
  id: string;
  label: string;
  description: string;
  icon: string;
  basePriceRange: [number, number]; // cents [min, max]
}

export interface Tier {
  id: string;
  label: string;
  description: string;
  features: string[];
  priceMultiplier: number;
  timelineMultiplier: number;
  recommended?: boolean;
}

export interface Module {
  id: string;
  label: string;
  description: string;
  scopeLimits: string[];
  basePrice: number; // cents
  timelineWeeks: number;
  dependencies: string[];
  tierAvailability: string[];
  icon: string;
}

export interface ConfigSelection {
  category: string | null;
  tier: string | null;
  selectedModules: string[];
}

export interface Quote {
  subtotal: number;
  tierMultiplier: number;
  adjustedTotal: number;
  prepayDiscount: number;
  prepayTotal: number;
  estimatedWeeks: number;
  milestones: MilestoneEstimate[];
  installments: Installment[];
}

export interface MilestoneEstimate {
  title: string;
  description: string;
  weeks: number;
  amount: number;
}

export interface Installment {
  label: string;
  amount: number;
  dueDescription: string;
}
