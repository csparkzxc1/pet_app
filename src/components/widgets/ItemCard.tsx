import React from "react";
import { View, Text, StyleSheet } from "react-native";
import type { CollectionItem } from "@/types";

interface ItemCardProps {
  item: CollectionItem;
  discovered: boolean;
  hint?: string;
}

export function ItemCard({ item, discovered, hint }: ItemCardProps) {
  return (
    <View style={[styles.card, !discovered && styles.cardLocked]}>
      <View style={[styles.imageContainer, !discovered && styles.silhouette]}>
        <Text style={styles.placeholder}>
          {discovered ? "🍽️" : "❓"}
        </Text>
      </View>
      <Text style={[styles.name, !discovered && styles.nameLocked]}>
        {discovered ? item.name : "???"}
      </Text>
      {discovered && item.description && (
        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>
      )}
      {!discovered && hint && (
        <Text style={styles.hint} numberOfLines={2}>
          {hint}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F0F0F0",
    flex: 1,
    margin: 4,
  },
  cardLocked: {
    backgroundColor: "#F8F8F8",
  },
  imageContainer: {
    width: 60,
    height: 60,
    borderRadius: 12,
    backgroundColor: "#FFF8F0",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  silhouette: {
    backgroundColor: "#E8E8E8",
  },
  placeholder: {
    fontSize: 28,
  },
  name: {
    fontSize: 13,
    fontWeight: "600",
    color: "#2D2D2D",
    textAlign: "center",
  },
  nameLocked: {
    color: "#C0C0C0",
  },
  description: {
    fontSize: 11,
    color: "#8E8E93",
    textAlign: "center",
    marginTop: 4,
  },
  hint: {
    fontSize: 10,
    color: "#B0B0B0",
    textAlign: "center",
    marginTop: 4,
    fontStyle: "italic",
  },
});
