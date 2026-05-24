import React, { useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from "react-native";
import { useRouter } from "expo-router";
import Animated, { FadeInDown } from "react-native-reanimated";
import * as Haptics from "expo-haptics";
import { CharacterSvg } from "@/components/character/CharacterSvg";
import { useCharacterStore } from "@/stores/characterStore";

function getKoreanLength(str: string): number {
  return [...str].length;
}

export default function NamingScreen() {
  const router = useRouter();
  const { setPet, completeOnboarding } = useCharacterStore();
  const [name, setName] = useState("");

  const nameLength = getKoreanLength(name);
  const isValid = nameLength >= 1 && nameLength <= 6;

  const handleNameChange = (text: string) => {
    if (getKoreanLength(text) <= 6) {
      setName(text);
    }
  };

  const handleConfirm = () => {
    if (!isValid) {
      Alert.alert("이름을 입력해주세요", "1~6자의 이름을 지어주세요.");
      return;
    }

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setPet("local-pet", name.trim());
    completeOnboarding();
    router.replace("/(tabs)");
  };

  return (
    <View style={styles.container}>
      <Animated.View
        entering={FadeInDown.duration(600)}
        style={styles.content}
      >
        <CharacterSvg expression="curious" outfit="none" hat="none" size={180} />

        <Text style={styles.title}>이름을 지어줄래?</Text>
        <Text style={styles.subtitle}>한글 6자까지 가능해요</Text>

        <View style={styles.inputWrap}>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={handleNameChange}
            placeholder="이름 입력"
            placeholderTextColor="#C0C0C0"
            maxLength={6}
            autoFocus
          />
          <Text style={styles.charCount}>{nameLength}/6</Text>
        </View>
      </Animated.View>

      <View style={styles.buttonWrap}>
        <Pressable
          style={[styles.button, !isValid && styles.buttonDisabled]}
          onPress={handleConfirm}
          disabled={!isValid}
        >
          <Text style={styles.buttonText}>완료!</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFDF7",
    paddingHorizontal: 32,
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#2D2D2D",
    textAlign: "center",
    marginTop: 24,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#8E8E93",
    marginBottom: 24,
  },
  inputWrap: {
    width: "100%",
    maxWidth: 250,
  },
  input: {
    borderBottomWidth: 2,
    borderBottomColor: "#A8C8B8",
    fontSize: 24,
    fontWeight: "600",
    color: "#2D2D2D",
    textAlign: "center",
    paddingVertical: 12,
  },
  charCount: {
    textAlign: "right",
    fontSize: 12,
    color: "#B0B0B0",
    marginTop: 4,
  },
  buttonWrap: {
    paddingBottom: 60,
  },
  button: {
    backgroundColor: "#A8C8B8",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  buttonText: {
    color: "white",
    fontSize: 17,
    fontWeight: "600",
  },
});
