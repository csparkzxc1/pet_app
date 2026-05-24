import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import Animated, { FadeIn, FadeInDown } from "react-native-reanimated";
import { CharacterSvg } from "@/components/character/CharacterSvg";

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Animated.View entering={FadeIn.duration(800)} style={styles.characterWrap}>
        <CharacterSvg expression="happy" outfit="none" hat="none" size={200} />
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(400).duration(600)}>
        <Text style={styles.title}>안녕!</Text>
        <Text style={styles.subtitle}>
          함께 걸으며 하루를 보내줄{"\n"}작은 친구를 만나볼까요?
        </Text>
      </Animated.View>

      <Animated.View
        entering={FadeInDown.delay(800).duration(600)}
        style={styles.buttonWrap}
      >
        <Pressable
          style={styles.button}
          onPress={() => router.push("/onboarding/permissions")}
        >
          <Text style={styles.buttonText}>시작하기</Text>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFDF7",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
  },
  characterWrap: {
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#2D2D2D",
    textAlign: "center",
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: "#8E8E93",
    textAlign: "center",
    lineHeight: 24,
    fontWeight: "400",
  },
  buttonWrap: {
    position: "absolute",
    bottom: 60,
    left: 32,
    right: 32,
  },
  button: {
    backgroundColor: "#A8C8B8",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontSize: 17,
    fontWeight: "600",
  },
});
