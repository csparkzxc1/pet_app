import React, { useEffect } from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CharacterCanvas } from "@/components/character/CharacterCanvas";
import { StepGauge } from "@/components/widgets/StepGauge";
import { AcornCounter } from "@/components/widgets/AcornCounter";
import { StreakBadge } from "@/components/widgets/StreakBadge";
import { StatBars } from "@/components/widgets/StatBars";
import { MoodPicker } from "@/components/widgets/MoodPicker";
import { FeedButton } from "@/components/widgets/FeedButton";
import { DiscoveryToast } from "@/components/widgets/DiscoveryToast";
import { useCharacterStore } from "@/stores/characterStore";
import { useDiaryStore } from "@/stores/diaryStore";
import { useStepSync, useCheckIn } from "@/hooks/useStepSync";
import { useStatDecay } from "@/hooks/useStatDecay";
import { deriveExpression } from "@/lib/character-logic";

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { name, setExpression, happiness, energy, hunger } = useCharacterStore();
  const lastMood = useDiaryStore((s) => s.lastMood);

  useStepSync();
  useCheckIn();
  useStatDecay();

  useEffect(() => {
    const expression = deriveExpression(
      { expression: "neutral", outfit: "none", hat: "none", happiness, energy, hunger },
      lastMood ?? undefined
    );
    setExpression(expression);
  }, [happiness, energy, hunger, lastMood, setExpression]);

  return (
    <View style={styles.root}>
      <DiscoveryToast />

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
          <View style={styles.headerBadges}>
            <StreakBadge />
            <AcornCounter />
          </View>
        </View>

        {/* Character */}
        <View style={styles.characterSection}>
          <CharacterCanvas />
        </View>

        {/* Feed Button */}
        <View style={styles.feedSection}>
          <FeedButton />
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
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#FFFDF7",
  },
  container: {
    flex: 1,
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
  headerBadges: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  characterSection: {
    alignItems: "center",
    paddingVertical: 16,
  },
  feedSection: {
    alignItems: "center",
    marginBottom: 8,
  },
  section: {
    marginTop: 16,
  },
});
