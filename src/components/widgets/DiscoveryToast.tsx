import React, { useEffect, useState, useRef } from "react";
import { View, Text, StyleSheet } from "react-native";
import Animated, { FadeInUp, FadeOutUp } from "react-native-reanimated";
import * as Haptics from "expo-haptics";
import { useCollectionStore } from "@/stores/collectionStore";
import { streetFoodItems } from "@/lib/korean-items";

export function DiscoveryToast() {
  const discoveredItems = useCollectionStore((s) => s.discoveredItems);
  const [toast, setToast] = useState<{ name: string } | null>(null);
  const prevCountRef = useRef(Object.keys(discoveredItems).length);

  useEffect(() => {
    const currentCount = Object.keys(discoveredItems).length;
    if (currentCount > prevCountRef.current) {
      const allIds = Object.keys(discoveredItems);
      const newestId = allIds[allIds.length - 1];
      const item = streetFoodItems.find((i) => i.id === newestId);

      if (item) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        setToast({ name: item.name });
        setTimeout(() => setToast(null), 3000);
      }
    }
    prevCountRef.current = currentCount;
  }, [discoveredItems]);

  if (!toast) return null;

  return (
    <Animated.View
      entering={FadeInUp.duration(300)}
      exiting={FadeOutUp.duration(300)}
      style={styles.container}
    >
      <Text style={styles.emoji}>🎉</Text>
      <View>
        <Text style={styles.title}>새로운 발견!</Text>
        <Text style={styles.name}>{toast.name}</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 60,
    left: 24,
    right: 24,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: "#D9EDE3",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
    zIndex: 100,
  },
  emoji: {
    fontSize: 28,
  },
  title: {
    fontSize: 12,
    color: "#5AA884",
    fontWeight: "600",
  },
  name: {
    fontSize: 16,
    fontWeight: "700",
    color: "#2D2D2D",
    marginTop: 2,
  },
});
