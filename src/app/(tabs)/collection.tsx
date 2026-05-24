import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  Pressable,
  Modal,
  StyleSheet,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, { FadeIn, ZoomIn } from "react-native-reanimated";
import { ItemCard } from "@/components/widgets/ItemCard";
import { streetFoodItems } from "@/lib/korean-items";
import { getUnlockHint } from "@/lib/unlock-conditions";
import { useCollectionStore } from "@/stores/collectionStore";
import { useStepStore } from "@/stores/stepStore";
import type { CollectionItem } from "@/types";

export default function CollectionScreen() {
  const insets = useSafeAreaInsets();
  const { discoveredItems } = useCollectionStore();
  const totalSteps = useStepStore((s) => s.totalSteps);
  const currentStreak = useCollectionStore((s) => s.currentStreak);
  const discoveredCount = Object.keys(discoveredItems).length;

  const [selectedItem, setSelectedItem] = useState<CollectionItem | null>(null);

  return (
    <View style={[styles.container, { paddingTop: insets.top + 16 }]}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>길거리 음식 도감</Text>
        <Text style={styles.count}>
          {discoveredCount}/{streetFoodItems.length}
        </Text>
      </View>

      {/* Progress summary */}
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{totalSteps.toLocaleString()}</Text>
          <Text style={styles.statLabel}>누적 걸음수</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{currentStreak}일</Text>
          <Text style={styles.statLabel}>연속 출석</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>
            {Math.round((discoveredCount / streetFoodItems.length) * 100)}%
          </Text>
          <Text style={styles.statLabel}>수집률</Text>
        </View>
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
            <Pressable
              style={styles.cardWrapper}
              onPress={() => setSelectedItem(item)}
            >
              <ItemCard
                item={item}
                discovered={discovered}
                hint={!discovered ? getUnlockHint(item) : undefined}
              />
            </Pressable>
          );
        }}
      />

      {/* Detail Modal */}
      <Modal
        visible={selectedItem !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedItem(null)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setSelectedItem(null)}
        >
          {selectedItem && (
            <Animated.View
              entering={ZoomIn.duration(200)}
              style={styles.modalContent}
            >
              <Text style={styles.modalEmoji}>
                {selectedItem.id in discoveredItems ? "🍽️" : "❓"}
              </Text>
              <Text style={styles.modalName}>
                {selectedItem.id in discoveredItems
                  ? selectedItem.name
                  : "???"}
              </Text>
              {selectedItem.id in discoveredItems ? (
                <>
                  {selectedItem.description && (
                    <Text style={styles.modalDesc}>
                      {selectedItem.description}
                    </Text>
                  )}
                  <Text style={styles.modalDate}>
                    발견일:{" "}
                    {new Date(
                      discoveredItems[selectedItem.id]!
                    ).toLocaleDateString("ko-KR")}
                  </Text>
                </>
              ) : (
                <Text style={styles.modalHint}>
                  {getUnlockHint(selectedItem)}
                </Text>
              )}

              <Pressable
                style={styles.modalClose}
                onPress={() => setSelectedItem(null)}
              >
                <Text style={styles.modalCloseText}>닫기</Text>
              </Pressable>
            </Animated.View>
          )}
        </Pressable>
      </Modal>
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
    marginBottom: 12,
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
  statsRow: {
    flexDirection: "row",
    marginHorizontal: 24,
    marginBottom: 16,
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 8,
    borderWidth: 1,
    borderColor: "#F0F0F0",
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statValue: {
    fontSize: 16,
    fontWeight: "700",
    color: "#2D2D2D",
  },
  statLabel: {
    fontSize: 11,
    color: "#8E8E93",
    marginTop: 2,
    fontWeight: "500",
  },
  statDivider: {
    width: 1,
    backgroundColor: "#F0F0F0",
    marginVertical: 4,
  },
  grid: {
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  row: {
    marginBottom: 4,
  },
  cardWrapper: {
    flex: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
    padding: 40,
  },
  modalContent: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 32,
    alignItems: "center",
    width: "100%",
    maxWidth: 300,
  },
  modalEmoji: {
    fontSize: 56,
    marginBottom: 16,
  },
  modalName: {
    fontSize: 22,
    fontWeight: "700",
    color: "#2D2D2D",
    marginBottom: 8,
  },
  modalDesc: {
    fontSize: 14,
    color: "#6A6A6A",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 8,
  },
  modalDate: {
    fontSize: 12,
    color: "#B0B0B0",
    marginBottom: 16,
  },
  modalHint: {
    fontSize: 14,
    color: "#8E8E93",
    textAlign: "center",
    fontStyle: "italic",
    marginBottom: 16,
  },
  modalClose: {
    backgroundColor: "#A8C8B8",
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 12,
  },
  modalCloseText: {
    color: "white",
    fontSize: 15,
    fontWeight: "600",
  },
});
