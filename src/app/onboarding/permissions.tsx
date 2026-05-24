import React, { useState } from "react";
import { View, Text, Pressable, StyleSheet, Alert, Platform } from "react-native";
import { useRouter } from "expo-router";
import Animated, { FadeInDown } from "react-native-reanimated";
import { requestHealthPermissions } from "@/lib/health";

export default function PermissionsScreen() {
  const router = useRouter();
  const [permissionGranted, setPermissionGranted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleRequestPermission = async () => {
    setLoading(true);
    try {
      const granted = await requestHealthPermissions();
      setPermissionGranted(granted);
      if (granted) {
        router.push("/onboarding/naming");
      } else {
        Alert.alert(
          "권한이 필요해요",
          "걸음수를 읽으려면 건강 데이터 접근을 허용해주세요.",
          [
            { text: "나중에", onPress: () => router.push("/onboarding/naming") },
            { text: "다시 시도", onPress: handleRequestPermission },
          ]
        );
      }
    } catch {
      Alert.alert("오류", "권한 요청 중 문제가 발생했어요.");
    } finally {
      setLoading(false);
    }
  };

  const healthLabel =
    Platform.OS === "ios" ? "Apple 건강" : "Health Connect";

  return (
    <View style={styles.container}>
      <Animated.View entering={FadeInDown.duration(600)}>
        <View style={styles.iconWrap}>
          <Text style={styles.icon}>🚶‍♀️</Text>
        </View>

        <Text style={styles.title}>걸음수를 읽어도 될까요?</Text>
        <Text style={styles.description}>
          {healthLabel}에서 걸음수를 가져와{"\n"}
          캐릭터를 성장시키는 데 사용해요.{"\n"}
          다른 건강 데이터는 읽지 않아요.
        </Text>
      </Animated.View>

      <View style={styles.buttonWrap}>
        <Pressable
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleRequestPermission}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? "요청 중..." : "걸음수 연결하기"}
          </Text>
        </Pressable>

        <Pressable
          style={styles.skipButton}
          onPress={() => router.push("/onboarding/naming")}
        >
          <Text style={styles.skipText}>나중에 할게요</Text>
        </Pressable>
      </View>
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
  iconWrap: {
    alignItems: "center",
    marginBottom: 24,
  },
  icon: {
    fontSize: 64,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#2D2D2D",
    textAlign: "center",
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    color: "#8E8E93",
    textAlign: "center",
    lineHeight: 24,
  },
  buttonWrap: {
    position: "absolute",
    bottom: 60,
    left: 32,
    right: 32,
    gap: 12,
  },
  button: {
    backgroundColor: "#A8C8B8",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: "white",
    fontSize: 17,
    fontWeight: "600",
  },
  skipButton: {
    paddingVertical: 12,
    alignItems: "center",
  },
  skipText: {
    color: "#B0B0B0",
    fontSize: 15,
  },
});
