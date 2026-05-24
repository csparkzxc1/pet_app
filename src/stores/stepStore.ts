import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { createMMKVStorage } from "@/lib/storage";

const mmkvStorage = createJSONStorage(() => createMMKVStorage());

interface StepStore {
  todaySteps: number;
  todayDate: string;
  stepGoal: number;
  totalSteps: number;
  todayCurrencyEarned: number;
  goalReached: boolean;
  bonusReached: boolean;
  lastSyncTime: number | null;

  setTodaySteps: (steps: number, date: string) => void;
  setStepGoal: (goal: number) => void;
  addTotalSteps: (steps: number) => void;
  setTodayCurrencyEarned: (amount: number) => void;
  setGoalReached: (reached: boolean) => void;
  setBonusReached: (reached: boolean) => void;
  setLastSyncTime: (time: number) => void;
  resetDaily: (date: string) => void;
}

function getTodayString(): string {
  return new Date().toISOString().split("T")[0]!;
}

export const useStepStore = create<StepStore>()(
  persist(
    (set) => ({
      todaySteps: 0,
      todayDate: getTodayString(),
      stepGoal: 6000,
      totalSteps: 0,
      todayCurrencyEarned: 0,
      goalReached: false,
      bonusReached: false,
      lastSyncTime: null,

      setTodaySteps: (steps, date) =>
        set((state) => {
          if (date !== state.todayDate) {
            return {
              todaySteps: steps,
              todayDate: date,
              todayCurrencyEarned: 0,
              goalReached: false,
              bonusReached: false,
            };
          }
          return { todaySteps: steps };
        }),

      setStepGoal: (goal) => set({ stepGoal: goal }),

      addTotalSteps: (steps) =>
        set((state) => ({ totalSteps: state.totalSteps + steps })),

      setTodayCurrencyEarned: (amount) =>
        set({ todayCurrencyEarned: amount }),

      setGoalReached: (reached) => set({ goalReached: reached }),

      setBonusReached: (reached) => set({ bonusReached: reached }),

      setLastSyncTime: (time) => set({ lastSyncTime: time }),

      resetDaily: (date) =>
        set({
          todaySteps: 0,
          todayDate: date,
          todayCurrencyEarned: 0,
          goalReached: false,
          bonusReached: false,
        }),
    }),
    { name: "step-store", storage: mmkvStorage }
  )
);
