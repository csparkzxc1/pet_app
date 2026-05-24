import React, { useEffect } from "react";
import { View, Pressable, StyleSheet } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";
import { CharacterSvg } from "./CharacterSvg";
import { useCharacterStore } from "@/stores/characterStore";

export function CharacterCanvas() {
  const { expression, outfit, hat } = useCharacterStore();

  const breathScale = useSharedValue(1);
  const tapScale = useSharedValue(1);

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
    transform: [
      { scale: breathScale.value * tapScale.value },
    ],
  }));

  const handleTap = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    tapScale.value = withSequence(
      withTiming(0.93, { duration: 100 }),
      withTiming(1.05, { duration: 150 }),
      withTiming(1, { duration: 200 })
    );
  };

  return (
    <Pressable onPress={handleTap}>
      <Animated.View style={[styles.container, animatedStyle]}>
        <View style={styles.shadow} />
        <CharacterSvg
          expression={expression}
          outfit={outfit}
          hat={hat}
          size={260}
        />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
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
});
