export type Expression =
  | "neutral"
  | "happy"
  | "sad"
  | "sleepy"
  | "excited"
  | "tired"
  | "curious"
  | "love"
  | "angry"
  | "wink";

export type Outfit = "none" | "hoodie" | "raincoat" | "hanbok" | "pajama";
export type Hat = "none" | "beanie" | "huntingcap" | "headband" | "seasonal";
export type Mood = "happy" | "calm" | "sad" | "angry" | "tired";

export interface CharacterState {
  expression: Expression;
  outfit: Outfit;
  hat: Hat;
  happiness: number;
  energy: number;
  hunger: number;
}

export interface Pet {
  id: string;
  userId: string;
  name: string;
  currentOutfit: Outfit;
  currentHat: Hat;
  currency: number;
  happiness: number;
  energy: number;
  hunger: number;
  level: number;
  createdAt: string;
  updatedAt: string;
}

export interface DailyStep {
  id: string;
  userId: string;
  date: string;
  steps: number;
  goalReached: boolean;
  bonusReached: boolean;
  currencyEarned: number;
}

export interface MoodEntry {
  id: string;
  userId: string;
  date: string;
  mood: Mood;
  note: string | null;
  createdAt: string;
}

export interface OwnedItem {
  userId: string;
  itemId: string;
  itemType: "outfit" | "hat";
  unlockedAt: string;
}

export interface CollectionItem {
  id: string;
  name: string;
  category: "street_food";
  imageAsset: string;
  unlock: {
    type: "steps" | "streak" | "time" | "season";
    value: number | string;
  };
  description?: string;
}

export interface CollectionProgress {
  userId: string;
  category: string;
  itemId: string;
  discoveredAt: string;
}

export interface Streak {
  userId: string;
  currentStreak: number;
  longestStreak: number;
  lastCheckIn: string | null;
  updatedAt: string;
}

export interface ShopItem {
  id: string;
  name: string;
  type: "outfit" | "hat";
  price: number;
  asset: string;
}
