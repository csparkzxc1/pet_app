import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { createMMKVStorage } from "@/lib/storage";

const mmkvStorage = createJSONStorage(() => createMMKVStorage());

interface CollectionStore {
  discoveredItems: Record<string, string>;
  ownedOutfits: string[];
  ownedHats: string[];
  currentStreak: number;
  longestStreak: number;
  lastCheckIn: string | null;

  discoverItem: (itemId: string) => void;
  isDiscovered: (itemId: string) => boolean;
  purchaseOutfit: (outfitId: string) => void;
  purchaseHat: (hatId: string) => void;
  ownsOutfit: (outfitId: string) => boolean;
  ownsHat: (hatId: string) => boolean;
  checkIn: (date: string) => void;
}

export const useCollectionStore = create<CollectionStore>()(
  persist(
    (set, get) => ({
      discoveredItems: {},
      ownedOutfits: ["none"],
      ownedHats: ["none"],
      currentStreak: 0,
      longestStreak: 0,
      lastCheckIn: null,

      discoverItem: (itemId) =>
        set((state) => ({
          discoveredItems: {
            ...state.discoveredItems,
            [itemId]: new Date().toISOString(),
          },
        })),

      isDiscovered: (itemId) => itemId in get().discoveredItems,

      purchaseOutfit: (outfitId) =>
        set((state) => ({
          ownedOutfits: [...new Set([...state.ownedOutfits, outfitId])],
        })),

      purchaseHat: (hatId) =>
        set((state) => ({
          ownedHats: [...new Set([...state.ownedHats, hatId])],
        })),

      ownsOutfit: (outfitId) => get().ownedOutfits.includes(outfitId),

      ownsHat: (hatId) => get().ownedHats.includes(hatId),

      checkIn: (date) =>
        set((state) => {
          const lastDate = state.lastCheckIn;
          let newStreak = 1;

          if (lastDate) {
            const last = new Date(lastDate);
            const current = new Date(date);
            const diffMs = current.getTime() - last.getTime();
            const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

            if (diffDays === 1) {
              newStreak = state.currentStreak + 1;
            } else if (diffDays === 0) {
              return {};
            }
          }

          return {
            currentStreak: newStreak,
            longestStreak: Math.max(state.longestStreak, newStreak),
            lastCheckIn: date,
          };
        }),
    }),
    { name: "collection-store", storage: mmkvStorage }
  )
);
