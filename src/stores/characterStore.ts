import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { createMMKVStorage } from "@/lib/storage";
import type { Expression, Outfit, Hat } from "@/types";

const mmkvStorage = createJSONStorage(() => createMMKVStorage());

interface CharacterStore {
  petId: string | null;
  name: string;
  expression: Expression;
  outfit: Outfit;
  hat: Hat;
  happiness: number;
  energy: number;
  hunger: number;
  currency: number;
  level: number;
  onboardingComplete: boolean;

  setPet: (petId: string, name: string) => void;
  setExpression: (expression: Expression) => void;
  setOutfit: (outfit: Outfit) => void;
  setHat: (hat: Hat) => void;
  updateStats: (stats: Partial<{ happiness: number; energy: number; hunger: number }>) => void;
  addCurrency: (amount: number) => void;
  spendCurrency: (amount: number) => boolean;
  completeOnboarding: () => void;
  reset: () => void;
}

export const useCharacterStore = create<CharacterStore>()(
  persist(
    (set, get) => ({
      petId: null,
      name: "",
      expression: "neutral",
      outfit: "none",
      hat: "none",
      happiness: 50,
      energy: 50,
      hunger: 50,
      currency: 0,
      level: 1,
      onboardingComplete: false,

      setPet: (petId, name) => set({ petId, name }),

      setExpression: (expression) => set({ expression }),

      setOutfit: (outfit) => set({ outfit }),

      setHat: (hat) => set({ hat }),

      updateStats: (stats) =>
        set((state) => ({
          happiness: Math.min(100, Math.max(0, stats.happiness ?? state.happiness)),
          energy: Math.min(100, Math.max(0, stats.energy ?? state.energy)),
          hunger: Math.min(100, Math.max(0, stats.hunger ?? state.hunger)),
        })),

      addCurrency: (amount) =>
        set((state) => ({ currency: state.currency + amount })),

      spendCurrency: (amount) => {
        const state = get();
        if (state.currency < amount) return false;
        set({ currency: state.currency - amount });
        return true;
      },

      completeOnboarding: () => set({ onboardingComplete: true }),

      reset: () =>
        set({
          petId: null,
          name: "",
          expression: "neutral",
          outfit: "none",
          hat: "none",
          happiness: 50,
          energy: 50,
          hunger: 50,
          currency: 0,
          level: 1,
          onboardingComplete: false,
        }),
    }),
    { name: "character-store", storage: mmkvStorage }
  )
);
