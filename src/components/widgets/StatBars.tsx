import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useCharacterStore } from "@/stores/characterStore";

function StatBar({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <View style={styles.barRow}>
      <Text style={styles.barLabel}>{label}</Text>
      <View style={styles.barBackground}>
        <View
          style={[
            styles.barFill,
            { width: `${value}%`, backgroundColor: color },
          ]}
        />
      </View>
      <Text style={styles.barValue}>{value}</Text>
    </View>
  );
}

export function StatBars() {
  const { happiness, energy, hunger } = useCharacterStore();

  return (
    <View style={styles.container}>
      <StatBar label="행복" value={happiness} color="#FFB040" />
      <StatBar label="에너지" value={energy} color="#5AA884" />
      <StatBar label="배고픔" value={100 - hunger} color="#FF8A80" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    gap: 8,
  },
  barRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  barLabel: {
    fontSize: 12,
    color: "#8E8E93",
    width: 40,
    fontWeight: "500",
  },
  barBackground: {
    flex: 1,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#F0F0F0",
    overflow: "hidden",
  },
  barFill: {
    height: "100%",
    borderRadius: 4,
  },
  barValue: {
    fontSize: 12,
    color: "#8E8E93",
    width: 28,
    textAlign: "right",
    fontWeight: "500",
  },
});
