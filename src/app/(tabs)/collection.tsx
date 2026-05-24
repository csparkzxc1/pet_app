import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ItemCard } from "@/components/widgets/ItemCard";
import { streetFoodItems } from "@/lib/korean-items";
import { getUnlockHint } from "@/lib/unlock-conditions";
import { useCollectionStore } from "@/stores/collectionStore";

export default function CollectionScreen() {
  const insets = useSafeAreaInsets();
  const { discoveredItems } = useCollectionStore();
  const discoveredCount = Object.keys(discoveredItems).length;

  return (
    <View style={[styles.container, { paddingTop: insets.top + 16 }]}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>길거리 음식 도감</Text>
        <Text style={styles.count}>
          {discoveredCount}/{streetFoodItems.length}
        </Text>
      </View>

      <FlatList
        data={streetFoodItems}
        keyExtractor={(item) => item.id}
        numColumns={3}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => {
          const discovered = item.id in discoveredItems;
          return (
            <ItemCard
              item={item}
              discovered={discovered}
              hint={!discovered ? getUnlockHint(item) : undefined}
            />
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFDF7",
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#2D2D2D",
  },
  count: {
    fontSize: 15,
    color: "#8E8E93",
    fontWeight: "500",
  },
  grid: {
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  row: {
    marginBottom: 4,
  },
});
