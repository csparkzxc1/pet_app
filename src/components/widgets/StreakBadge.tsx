import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useCollectionStore } from "@/stores/collectionStore";

export function StreakBadge() {
  const currentStreak = useCollectionStore((s) => s.currentStreak);

  if (currentStreak === 0) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.flame}>🔥</Text>
      <Text style={styles.count}>{currentStreak}일째</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF3D1",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#FFE08A",
  },
  flame: {
    fontSize: 14,
    marginRight: 4,
  },
  count: {
    fontSize: 13,
    fontWeight: "600",
    color: "#8B6914",
  },
});
