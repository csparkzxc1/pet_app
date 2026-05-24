import React, { useEffect, useCallback } from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CharacterCanvas } from "@/components/character/CharacterCanvas";
import { StepGauge } from "@/components/widgets/StepGauge";
import { AcornCounter } from "@/components/widgets/AcornCounter";
import { StatBars } from "@/components/widgets/StatBars";
import { MoodPicker } from "@/components/widgets/MoodPicker";
import { useCharacterStore } from "@/stores/characterStore";
import { useStepStore } from "@/stores/stepStore";
import { useDiaryStore } from "@/stores/diaryStore";
import { getTodaySteps, formatDate } from "@/lib/health";
import { calculateStepRewards, deriveExpression } from "@/lib/character-logic";

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { name, setExpression, addCurrency, updateStats, happiness, energy, hunger } =
    useCharacterStore();
  const {
    setTodaySteps,
    setGoalReached,
    setBonusReached,
    setTodayCurrencyEarned,
    setLastSyncTime,
    todayCurrencyEarned,
  } = useStepStore();
  const lastMood = useDiaryStore((s) => s.lastMood);

  const syncSteps = useCallback(async () => {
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

    if (rewards.happinessBoost > 0) {
      updateStats({ happiness: happiness + rewards.happinessBoost });
    }

    setLastSyncTime(Date.now());
  }, [
    setTodaySteps,
    setGoalReached,
    setBonusReached,
    setTodayCurrencyEarned,
    setLastSyncTime,
    todayCurrencyEarned,
    addCurrency,
    updateStats,
    happiness,
  ]);

  useEffect(() => {
    syncSteps();
    const interval = setInterval(syncSteps, 60 * 60 * 1000);
    return () => clearInterval(interval);
  }, [syncSteps]);

  useEffect(() => {
    const expression = deriveExpression(
      { expression: "neutral", outfit: "none", hat: "none", happiness, energy, hunger },
      lastMood ?? undefined
    );
    setExpression(expression);
  }, [happiness, energy, hunger, lastMood, setExpression]);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + 16 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>{name}와 함께하는 하루</Text>
        </View>
        <AcornCounter />
      </View>

      {/* Character */}
      <View style={styles.characterSection}>
        <CharacterCanvas />
      </View>

      {/* Step Gauge */}
      <StepGauge />

      {/* Stats */}
      <StatBars />

      {/* Mood Picker */}
      <View style={styles.section}>
        <MoodPicker />
      </View>

      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFDF7",
  },
  content: {
    paddingBottom: 40,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    marginBottom: 8,
  },
  greeting: {
    fontSize: 18,
    fontWeight: "600",
    color: "#2D2D2D",
  },
  characterSection: {
    alignItems: "center",
    paddingVertical: 16,
  },
  section: {
    marginTop: 16,
  },
});
