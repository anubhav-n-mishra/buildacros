import { create } from "zustand";
import type { ConfigSelection, Quote } from "@/types/configurator";
import { calculateQuote, validateSelection } from "@/lib/engine/calculator";

interface ConfiguratorState {
  currentStep: number;
  selection: ConfigSelection;
  quote: Quote | null;
  validationErrors: { moduleId: string; requires: string }[];

  // Actions
  setCategory: (categoryId: string) => void;
  setTier: (tierId: string) => void;
  toggleModule: (moduleId: string) => void;
  setModules: (moduleIds: string[]) => void;
  nextStep: () => void;
  prevStep: () => void;
  goToStep: (step: number) => void;
  resetConfig: () => void;
}

const initialSelection: ConfigSelection = {
  category: null,
  tier: null,
  selectedModules: [],
};

export const useConfiguratorStore = create<ConfiguratorState>((set, get) => ({
  currentStep: 1,
  selection: { ...initialSelection },
  quote: null,
  validationErrors: [],

  setCategory: (categoryId) => {
    set((state) => {
      const selection = { ...state.selection, category: categoryId };
      return { selection, quote: calculateQuote(selection) };
    });
  },

  setTier: (tierId) => {
    set((state) => {
      const selection = { ...state.selection, tier: tierId, selectedModules: [] };
      return { selection, quote: calculateQuote(selection), validationErrors: [] };
    });
  },

  toggleModule: (moduleId) => {
    set((state) => {
      const current = state.selection.selectedModules;
      const isSelected = current.includes(moduleId);
      const selectedModules = isSelected
        ? current.filter((id) => id !== moduleId)
        : [...current, moduleId];

      const selection = { ...state.selection, selectedModules };
      const tier = selection.tier || "starter";
      const validation = validateSelection(selectedModules, tier);
      return {
        selection,
        quote: calculateQuote(selection),
        validationErrors: validation.missingDeps,
      };
    });
  },

  setModules: (moduleIds) => {
    set((state) => {
      const selection = { ...state.selection, selectedModules: moduleIds };
      const tier = selection.tier || "starter";
      const validation = validateSelection(moduleIds, tier);
      return {
        selection,
        quote: calculateQuote(selection),
        validationErrors: validation.missingDeps,
      };
    });
  },

  nextStep: () => set((state) => ({ currentStep: Math.min(4, state.currentStep + 1) })),
  prevStep: () => set((state) => ({ currentStep: Math.max(1, state.currentStep - 1) })),
  goToStep: (step) => set({ currentStep: step }),

  resetConfig: () =>
    set({
      currentStep: 1,
      selection: { ...initialSelection },
      quote: null,
      validationErrors: [],
    }),
}));
