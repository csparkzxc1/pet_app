import { useEffect, useRef, useCallback } from "react";
import { AppState, type AppStateStatus } from "react-native";
import { getTodaySteps, formatDate } from "@/lib/health";
import { calculateStepRewards, getStreakBonus } from "@/lib/character-logic";
import { checkUnlockCondition } from "@/lib/unlock-conditions";
import { streetFoodItems } from "@/lib/korean-items";
import { useCharacterStore } from "@/stores/characterStore";
import { useStepStore } from "@/stores/stepStore";
import { useCollectionStore } from "@/stores/collectionStore";

const SYNC_INTERVAL_MS = 60 * 60 * 1000;
const MIN_SYNC_GAP_MS = 30 * 1000;

export function useStepSync() {
  const addCurrency = useCharacterStore((s) => s.addCurrency);
  const updateStats = useCharacterStore((s) => s.updateStats);
  const happiness = useCharacterStore((s) => s.happiness);

  const {
    setTodaySteps,
    setGoalReached,
    setBonusReached,
    setTodayCurrencyEarned,
    setLastSyncTime,
    addTotalSteps,
    todayCurrencyEarned,
    todaySteps: prevSteps,
    lastSyncTime,
  } = useStepStore();

  const { discoverItem, discoveredItems, currentStreak } = useCollectionStore();

  const syncSteps = useCallback(async () => {
    const now = Date.now();
    if (lastSyncTime && now - lastSyncTime < MIN_SYNC_GAP_MS) return;

    const today = formatDate(new Date());
    const steps = await getTodaySteps();
    setTodaySteps(steps, today);

    const rewards = calculateStepRewards(steps);
    setGoalReached(rewards.goalReached);
    setBonusReached(rewards.bonusReached);

    const newCurrency = rewards.currency - todayCurrencyEarned;
    if (newCurrency > 0) {
      addCurrency(newCurrency);
      setTodayCurrencyEarned(rewards.currency);
    }

    const stepDelta = steps - prevSteps;
    if (stepDelta > 0) {
      addTotalSteps(stepDelta);
    }

    if (rewards.happinessBoost > 0) {
      updateStats({ happiness: Math.min(100, happiness + rewards.happinessBoost) });
    }

    setLastSyncTime(now);

    checkCollectionUnlocks(
      useStepStore.getState().totalSteps,
      currentStreak,
      discoveredItems,
      discoverItem
    );
  }, [
    lastSyncTime,
    setTodaySteps,
    setGoalReached,
    setBonusReached,
    setTodayCurrencyEarned,
    setLastSyncTime,
    addTotalSteps,
    todayCurrencyEarned,
    prevSteps,
    addCurrency,
    updateStats,
    happiness,
    currentStreak,
    discoveredItems,
    discoverItem,
  ]);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    syncSteps();

    intervalRef.current = setInterval(syncSteps, SYNC_INTERVAL_MS);

    const subscription = AppState.addEventListener(
      "change",
      (nextState: AppStateStatus) => {
        if (nextState === "active") {
          syncSteps();
        }
      }
    );

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      subscription.remove();
    };
  }, [syncSteps]);
}

export function useCheckIn() {
  const { checkIn, currentStreak, lastCheckIn } = useCollectionStore();
  const addCurrency = useCharacterStore((s) => s.addCurrency);

  useEffect(() => {
    const today = formatDate(new Date());
    if (lastCheckIn === today) return;

    checkIn(today);

    const bonus = getStreakBonus(currentStreak + 1);
    if (bonus > 0) {
      addCurrency(bonus);
    }
  }, [checkIn, currentStreak, lastCheckIn, addCurrency]);
}

function checkCollectionUnlocks(
  totalSteps: number,
  currentStreak: number,
  discoveredItems: Record<string, string>,
  discoverItem: (id: string) => void
) {
  for (const item of streetFoodItems) {
    if (item.id in discoveredItems) continue;
    if (checkUnlockCondition(item, totalSteps, currentStreak)) {
      discoverItem(item.id);
    }
  }
}
