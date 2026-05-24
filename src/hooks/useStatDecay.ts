import { useEffect, useRef } from "react";
import { useCharacterStore } from "@/stores/characterStore";
import { decayStats } from "@/lib/character-logic";

const DECAY_INTERVAL_MS = 30 * 60 * 1000;

export function useStatDecay() {
  const updateStats = useCharacterStore((s) => s.updateStats);
  const happiness = useCharacterStore((s) => s.happiness);
  const energy = useCharacterStore((s) => s.energy);
  const hunger = useCharacterStore((s) => s.hunger);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      const state = useCharacterStore.getState();
      const decayed = decayStats({
        expression: state.expression,
        outfit: state.outfit,
        hat: state.hat,
        happiness: state.happiness,
        energy: state.energy,
        hunger: state.hunger,
      });
      updateStats({
        happiness: decayed.happiness,
        energy: decayed.energy,
        hunger: decayed.hunger,
      });
    }, DECAY_INTERVAL_MS);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [updateStats]);
}
