import React, { useEffect, useState, useCallback } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  withDelay,
  Easing,
  FadeIn,
  FadeOut,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";
import { CharacterSvg } from "./CharacterSvg";
import { useCharacterStore } from "@/stores/characterStore";
import type { Expression } from "@/types";

const TAP_EXPRESSIONS: Expression[] = ["happy", "excited", "love", "wink", "curious"];

const SPEECH_BUBBLES = [
  "오늘도 힘내자!",
  "같이 걸을래?",
  "좋은 하루~",
  "배고파...",
  "졸려..zzZ",
  "산책 가자!",
  "잘하고 있어!",
  "힘들면 쉬어도 돼",
  "넌 충분해",
  "고마워!",
];

export function CharacterCanvas() {
  const { expression, outfit, hat, setExpression, happiness, energy, hunger } =
    useCharacterStore();

  const breathScale = useSharedValue(1);
  const tapScale = useSharedValue(1);
  const [speechBubble, setSpeechBubble] = useState<string | null>(null);
  const [tapExpression, setTapExpression] = useState<Expression | null>(null);

  useEffect(() => {
    breathScale.value = withRepeat(
      withSequence(
        withTiming(1.02, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );
  }, [breathScale]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: breathScale.value * tapScale.value }],
  }));

  const handleTap = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    tapScale.value = withSequence(
      withTiming(0.92, { duration: 80 }),
      withTiming(1.06, { duration: 120 }),
      withTiming(0.98, { duration: 100 }),
      withTiming(1, { duration: 150 })
    );

    const randomExpr =
      TAP_EXPRESSIONS[Math.floor(Math.random() * TAP_EXPRESSIONS.length)]!;
    setTapExpression(randomExpr);

    const bubble =
      energy < 30
        ? "졸려..zzZ"
        : hunger > 70
          ? "배고파..."
          : SPEECH_BUBBLES[Math.floor(Math.random() * SPEECH_BUBBLES.length)]!;
    setSpeechBubble(bubble);

    setTimeout(() => {
      setTapExpression(null);
      setSpeechBubble(null);
    }, 2500);
  }, [tapScale, energy, hunger]);

  const displayExpression = tapExpression ?? expression;

  return (
    <View style={styles.wrapper}>
      {speechBubble && (
        <Animated.View
          entering={FadeIn.duration(200)}
          exiting={FadeOut.duration(300)}
          style={styles.speechBubble}
        >
          <Text style={styles.speechText}>{speechBubble}</Text>
          <View style={styles.speechTail} />
        </Animated.View>
      )}

      <Pressable onPress={handleTap}>
        <Animated.View style={[styles.container, animatedStyle]}>
          <View style={styles.shadow} />
          <CharacterSvg
            expression={displayExpression}
            outfit={outfit}
            hat={hat}
            size={260}
          />
        </Animated.View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: "center",
    position: "relative",
  },
  container: {
    alignItems: "center",
    justifyContent: "center",
    width: 260,
    height: 260,
  },
  shadow: {
    position: "absolute",
    bottom: 0,
    width: 120,
    height: 20,
    borderRadius: 60,
    backgroundColor: "rgba(0,0,0,0.08)",
  },
  speechBubble: {
    position: "absolute",
    top: -20,
    zIndex: 10,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E8E8E8",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  speechText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#2D2D2D",
  },
  speechTail: {
    position: "absolute",
    bottom: -8,
    alignSelf: "center",
    left: "50%",
    marginLeft: -6,
    width: 0,
    height: 0,
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderTopWidth: 8,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    borderTopColor: "#FFFFFF",
  },
});
