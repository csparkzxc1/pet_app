import type { CharacterState, Expression, Mood } from "@/types";

export function deriveExpression(
  state: CharacterState,
  lastMood?: Mood
): Expression {
  if (state.energy < 20) return "tired";
  if (state.hunger > 80) return "sad";
  if (state.happiness > 80) return "happy";
  if (lastMood === "sad") return "sad";
  if (lastMood === "angry") return "angry";
  if (lastMood === "tired") return "sleepy";
  if (lastMood === "happy") return "excited";
  return "neutral";
}

export function calculateStepRewards(steps: number) {
  const baseCurrency = Math.floor(steps / 100);
  let bonusCurrency = 0;
  let goalReached = false;
  let bonusReached = false;
  let happinessBoost = 0;

  if (steps >= 6000) {
    goalReached = true;
    happinessBoost = 20;
  }

  if (steps >= 10000) {
    bonusReached = true;
    bonusCurrency = 50;
  }

  return {
    currency: baseCurrency + bonusCurrency,
    goalReached,
    bonusReached,
    happinessBoost,
  };
}

export function getStreakBonus(streak: number): number {
  if (streak >= 30) return 200;
  if (streak >= 14) return 100;
  if (streak >= 7) return 50;
  if (streak >= 3) return 20;
  return 0;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function decayStats(state: CharacterState): CharacterState {
  return {
    ...state,
    energy: clamp(state.energy - 2, 0, 100),
    hunger: clamp(state.hunger + 3, 0, 100),
    happiness: clamp(state.happiness - 1, 0, 100),
  };
}
