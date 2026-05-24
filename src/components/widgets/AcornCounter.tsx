import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useCharacterStore } from "@/stores/characterStore";

export function AcornCounter() {
  const currency = useCharacterStore((s) => s.currency);

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🌰</Text>
      <Text style={styles.count}>{currency.toLocaleString()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF8F0",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#FFE0B3",
  },
  icon: {
    fontSize: 18,
    marginRight: 6,
  },
  count: {
    fontSize: 16,
    fontWeight: "600",
    color: "#8B6914",
  },
});
