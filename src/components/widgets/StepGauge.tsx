import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Animated, {
  useAnimatedStyle,
  withTiming,
  Easing,
} from "react-native-reanimated";
import { useStepStore } from "@/stores/stepStore";

export function StepGauge() {
  const { todaySteps, stepGoal, goalReached, bonusReached } = useStepStore();
  const progress = Math.min(todaySteps / stepGoal, 1);

  const barStyle = useAnimatedStyle(() => ({
    width: withTiming(`${progress * 100}%` as unknown as number, {
      duration: 800,
      easing: Easing.out(Easing.cubic),
    }),
  }));

  const barColor = bonusReached
    ? "#FFB040"
    : goalReached
      ? "#5AA884"
      : "#A8C8B8";

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.label}>오늘 걸음수</Text>
        <Text style={styles.steps}>
          {todaySteps.toLocaleString()}
          <Text style={styles.goal}> / {stepGoal.toLocaleString()}보</Text>
        </Text>
      </View>

      <View style={styles.barBackground}>
        <Animated.View
          style={[
            styles.barFill,
            barStyle,
            { backgroundColor: barColor },
          ]}
        />
      </View>

      {goalReached && (
        <Text style={styles.message}>
          {bonusReached ? "대단해요! 10,000보 달성!" : "목표 달성! 잘 걸었어요"}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    marginBottom: 10,
  },
  label: {
    fontSize: 14,
    color: "#8E8E93",
    fontWeight: "500",
  },
  steps: {
    fontSize: 22,
    fontWeight: "700",
    color: "#2D2D2D",
  },
  goal: {
    fontSize: 14,
    fontWeight: "400",
    color: "#8E8E93",
  },
  barBackground: {
    height: 12,
    borderRadius: 6,
    backgroundColor: "#E8E8E8",
    overflow: "hidden",
  },
  barFill: {
    height: "100%",
    borderRadius: 6,
    minWidth: 12,
  },
  message: {
    marginTop: 8,
    fontSize: 13,
    color: "#5AA884",
    fontWeight: "500",
    textAlign: "center",
  },
});
