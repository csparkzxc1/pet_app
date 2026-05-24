import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Alert,
  StyleSheet,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as Haptics from "expo-haptics";
import { CharacterSvg } from "@/components/character/CharacterSvg";
import { AcornCounter } from "@/components/widgets/AcornCounter";
import { useCharacterStore } from "@/stores/characterStore";
import { useCollectionStore } from "@/stores/collectionStore";
import { shopItems } from "@/lib/shop-items";
import type { Outfit, Hat } from "@/types";

type Tab = "outfit" | "hat";

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const {
    name,
    expression,
    outfit,
    hat,
    currency,
    setOutfit,
    setHat,
    spendCurrency,
  } = useCharacterStore();
  const { ownsOutfit, ownsHat, purchaseOutfit, purchaseHat } =
    useCollectionStore();

  const [tab, setTab] = useState<Tab>("outfit");
  const [previewOutfit, setPreviewOutfit] = useState<Outfit>(outfit);
  const [previewHat, setPreviewHat] = useState<Hat>(hat);

  const outfits = shopItems.filter((i) => i.type === "outfit");
  const hats = shopItems.filter((i) => i.type === "hat");

  const items = tab === "outfit" ? outfits : hats;

  const handleSelectItem = (item: (typeof shopItems)[number]) => {
    if (item.type === "outfit") {
      setPreviewOutfit(item.id as Outfit);
    } else {
      setPreviewHat(item.id as Hat);
    }
  };

  const handlePurchase = (item: (typeof shopItems)[number]) => {
    const owns =
      item.type === "outfit" ? ownsOutfit(item.id) : ownsHat(item.id);

    if (owns) {
      if (item.type === "outfit") {
        setOutfit(item.id as Outfit);
      } else {
        setHat(item.id as Hat);
      }
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      return;
    }

    if (currency < item.price) {
      Alert.alert("도토리가 부족해요", `${item.price}개가 필요해요.`);
      return;
    }

    Alert.alert(
      `${item.name} 구매`,
      `도토리 ${item.price}개를 사용할까요?`,
      [
        { text: "취소", style: "cancel" },
        {
          text: "구매",
          onPress: () => {
            const success = spendCurrency(item.price);
            if (success) {
              if (item.type === "outfit") {
                purchaseOutfit(item.id);
                setOutfit(item.id as Outfit);
              } else {
                purchaseHat(item.id);
                setHat(item.id as Hat);
              }
              Haptics.notificationAsync(
                Haptics.NotificationFeedbackType.Success
              );
            }
          },
        },
      ]
    );
  };

  const handleRemove = () => {
    if (tab === "outfit") {
      setOutfit("none");
      setPreviewOutfit("none");
    } else {
      setHat("none");
      setPreviewHat("none");
    }
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{
        paddingTop: insets.top + 16,
        paddingBottom: 40,
      }}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>{name} 꾸미기</Text>
        <AcornCounter />
      </View>

      {/* Preview */}
      <View style={styles.preview}>
        <CharacterSvg
          expression={expression}
          outfit={previewOutfit}
          hat={previewHat}
          size={220}
        />
      </View>

      {/* Tab Switcher */}
      <View style={styles.tabRow}>
        <Pressable
          style={[styles.tab, tab === "outfit" && styles.tabActive]}
          onPress={() => setTab("outfit")}
        >
          <Text
            style={[
              styles.tabText,
              tab === "outfit" && styles.tabTextActive,
            ]}
          >
            의상
          </Text>
        </Pressable>
        <Pressable
          style={[styles.tab, tab === "hat" && styles.tabActive]}
          onPress={() => setTab("hat")}
        >
          <Text
            style={[
              styles.tabText,
              tab === "hat" && styles.tabTextActive,
            ]}
          >
            모자
          </Text>
        </Pressable>
      </View>

      {/* Remove Button */}
      <Pressable style={styles.removeButton} onPress={handleRemove}>
        <Text style={styles.removeText}>벗기</Text>
      </Pressable>

      {/* Items Grid */}
      <View style={styles.itemGrid}>
        {items.map((item) => {
          const owns =
            item.type === "outfit"
              ? ownsOutfit(item.id)
              : ownsHat(item.id);
          const isEquipped =
            item.type === "outfit"
              ? outfit === item.id
              : hat === item.id;
          const isPreviewing =
            item.type === "outfit"
              ? previewOutfit === item.id
              : previewHat === item.id;

          return (
            <Pressable
              key={item.id}
              style={[
                styles.itemCard,
                isPreviewing && styles.itemCardSelected,
                isEquipped && styles.itemCardEquipped,
              ]}
              onPress={() => handleSelectItem(item)}
              onLongPress={() => handlePurchase(item)}
            >
              <Text style={styles.itemEmoji}>
                {item.type === "outfit" ? "👕" : "🎩"}
              </Text>
              <Text style={styles.itemName}>{item.name}</Text>
              {owns ? (
                <Text style={styles.ownedBadge}>보유중</Text>
              ) : (
                <Text style={styles.priceBadge}>🌰 {item.price}</Text>
              )}
            </Pressable>
          );
        })}
      </View>

      {/* Apply Button */}
      <Pressable
        style={styles.applyButton}
        onPress={() => {
          const outfitItem = outfits.find((i) => i.id === previewOutfit);
          const hatItem = hats.find((i) => i.id === previewHat);

          if (outfitItem) handlePurchase(outfitItem);
          if (hatItem) handlePurchase(hatItem);
        }}
      >
        <Text style={styles.applyText}>적용하기</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFDF7",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    marginBottom: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#2D2D2D",
  },
  preview: {
    alignItems: "center",
    paddingVertical: 16,
  },
  tabRow: {
    flexDirection: "row",
    marginHorizontal: 24,
    borderRadius: 12,
    backgroundColor: "#F0F0F0",
    padding: 3,
    marginBottom: 12,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  tabActive: {
    backgroundColor: "#FFFFFF",
  },
  tabText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#8E8E93",
  },
  tabTextActive: {
    color: "#2D2D2D",
    fontWeight: "600",
  },
  removeButton: {
    alignSelf: "center",
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#F5F5F5",
    marginBottom: 16,
  },
  removeText: {
    fontSize: 13,
    color: "#8E8E93",
    fontWeight: "500",
  },
  itemGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 20,
    gap: 8,
  },
  itemCard: {
    width: "30%",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 12,
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#F0F0F0",
  },
  itemCardSelected: {
    borderColor: "#A8C8B8",
    backgroundColor: "#F0F7F4",
  },
  itemCardEquipped: {
    borderColor: "#5AA884",
  },
  itemEmoji: {
    fontSize: 28,
    marginBottom: 6,
  },
  itemName: {
    fontSize: 13,
    fontWeight: "600",
    color: "#2D2D2D",
    marginBottom: 4,
  },
  ownedBadge: {
    fontSize: 11,
    color: "#5AA884",
    fontWeight: "500",
  },
  priceBadge: {
    fontSize: 11,
    color: "#8B6914",
    fontWeight: "500",
  },
  applyButton: {
    marginHorizontal: 24,
    marginTop: 20,
    backgroundColor: "#A8C8B8",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
  },
  applyText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});
