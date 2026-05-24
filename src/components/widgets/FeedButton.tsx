import React, { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";
import * as Haptics from "expo-haptics";
import { useCharacterStore } from "@/stores/characterStore";

const FEED_COST = 10;
const ENERGY_RESTORE = 15;
const HUNGER_REDUCE = 20;

export function FeedButton() {
  const { currency, spendCurrency, updateStats, energy, hunger } =
    useCharacterStore();
  const [showFeedback, setShowFeedback] = useState(false);

  const canFeed = currency >= FEED_COST && hunger > 20;

  const handleFeed = () => {
    if (!canFeed) return;

    const success = spendCurrency(FEED_COST);
    if (!success) return;

    updateStats({
      energy: Math.min(100, energy + ENERGY_RESTORE),
      hunger: Math.max(0, hunger - HUNGER_REDUCE),
    });

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setShowFeedback(true);
    setTimeout(() => setShowFeedback(false), 1500);
  };

  return (
    <View style={styles.container}>
      <Pressable
        style={[styles.button, !canFeed && styles.buttonDisabled]}
        onPress={handleFeed}
        disabled={!canFeed}
      >
        <Text style={styles.emoji}>🍙</Text>
        <Text style={[styles.text, !canFeed && styles.textDisabled]}>
          간식 주기
        </Text>
        <Text style={[styles.cost, !canFeed && styles.textDisabled]}>
          🌰 {FEED_COST}
        </Text>
      </Pressable>

      {showFeedback && (
        <Animated.View
          entering={FadeIn.duration(200)}
          exiting={FadeOut.duration(300)}
          style={styles.feedback}
        >
          <Text style={styles.feedbackText}>냠냠! 맛있다~</Text>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    position: "relative",
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#FFF8F0",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#FFE0B3",
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  emoji: {
    fontSize: 18,
  },
  text: {
    fontSize: 14,
    fontWeight: "600",
    color: "#8B6914",
  },
  textDisabled: {
    color: "#C0C0C0",
  },
  cost: {
    fontSize: 12,
    color: "#B0A070",
    fontWeight: "500",
  },
  feedback: {
    position: "absolute",
    top: -30,
    backgroundColor: "#FFF3D1",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 12,
  },
  feedbackText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#8B6914",
  },
});
