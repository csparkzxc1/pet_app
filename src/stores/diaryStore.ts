import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { createMMKVStorage } from "@/lib/storage";
import type { Mood } from "@/types";

const mmkvStorage = createJSONStorage(() => createMMKVStorage());

interface DiaryEntry {
  date: string;
  mood: Mood;
  note: string | null;
}

interface DiaryStore {
  entries: Record<string, DiaryEntry>;
  lastMood: Mood | null;

  addEntry: (date: string, mood: Mood, note: string | null) => void;
  getEntry: (date: string) => DiaryEntry | undefined;
  hasEntryToday: () => boolean;
}

function getTodayString(): string {
  return new Date().toISOString().split("T")[0]!;
}

export const useDiaryStore = create<DiaryStore>()(
  persist(
    (set, get) => ({
      entries: {},
      lastMood: null,

      addEntry: (date, mood, note) =>
        set((state) => ({
          entries: {
            ...state.entries,
            [date]: { date, mood, note },
          },
          lastMood: mood,
        })),

      getEntry: (date) => get().entries[date],

      hasEntryToday: () => {
        const today = getTodayString();
        return today in get().entries;
      },
    }),
    { name: "diary-store", storage: mmkvStorage }
  )
);
