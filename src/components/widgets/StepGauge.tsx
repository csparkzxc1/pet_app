import React, { useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from "react-native-reanimated";
import { useStepStore } from "@/stores/stepStore";

export function StepGauge() {
  const { todaySteps, stepGoal, goalReached, bonusReached } = useStepStore();
  const progress = Math.min(todaySteps / stepGoal, 1);

  const animatedWidth = useSharedValue(0);

  useEffect(() => {
    animatedWidth.value = withTiming(progress, {
      duration: 800,
      easing: Easing.out(Easing.cubic),
    });
  }, [progress, animatedWidth]);

  const barStyle = useAnimatedStyle(() => ({
    width: `${animatedWidth.value * 100}%`,
  }));

  const barColor = bonusReached
    ? "#FFB040"
    : goalReached
      ? "#5AA884"
      : "#A8C8B8";

  const percentage = Math.round(progress * 100);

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

      <View style={styles.footer}>
        <Text style={styles.percentage}>{percentage}%</Text>
        {goalReached && (
          <Text style={styles.message}>
            {bonusReached
              ? "🎉 10,000보 달성! 보너스 도토리 획득"
              : "🎊 목표 달성! 잘 걸었어요"}
          </Text>
        )}
      </View>

      {/* Milestone markers */}
      <View style={styles.milestones}>
        <View style={[styles.milestone, { left: "0%" }]}>
          <Text style={styles.milestoneText}>0</Text>
        </View>
        <View style={[styles.milestone, { left: `${Math.min((6000 / stepGoal) * 100, 100)}%` }]}>
          <Text style={styles.milestoneText}>목표</Text>
        </View>
        {stepGoal <= 10000 && (
          <View style={[styles.milestone, { left: `${Math.min((10000 / stepGoal) * 100, 100)}%` }]}>
            <Text style={styles.milestoneText}>보너스</Text>
          </View>
        )}
      </View>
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
    height: 14,
    borderRadius: 7,
    backgroundColor: "#E8E8E8",
    overflow: "hidden",
  },
  barFill: {
    height: "100%",
    borderRadius: 7,
    minWidth: 14,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 6,
  },
  percentage: {
    fontSize: 12,
    color: "#B0B0B0",
    fontWeight: "500",
  },
  message: {
    fontSize: 13,
    color: "#5AA884",
    fontWeight: "500",
  },
  milestones: {
    position: "relative",
    height: 16,
    marginTop: 4,
  },
  milestone: {
    position: "absolute",
    transform: [{ translateX: -12 }],
  },
  milestoneText: {
    fontSize: 10,
    color: "#C0C0C0",
    fontWeight: "500",
  },
});
