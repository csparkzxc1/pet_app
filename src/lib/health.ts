import { Platform } from "react-native";

export interface StepData {
  steps: number;
  date: string;
}

let healthModule: {
  isAvailable: () => Promise<boolean>;
  requestPermissions: (permissions: string[]) => Promise<boolean>;
  queryQuantitySamples: (opts: {
    quantityType: string;
    startDate: string;
    endDate: string;
  }) => Promise<{ quantity: number }[]>;
} | null = null;

let healthAvailable = false;
let permissionGranted = false;

async function loadHealthModule(): Promise<boolean> {
  if (Platform.OS === "web") return false;
  if (healthModule) return true;

  try {
    healthModule = require("expo-health");
    const available = await healthModule!.isAvailable();
    healthAvailable = available;
    return available;
  } catch {
    healthAvailable = false;
    return false;
  }
}

export async function requestHealthPermissions(): Promise<boolean> {
  const available = await loadHealthModule();

  if (!available || !healthModule) {
    if (__DEV__) {
      healthAvailable = true;
      permissionGranted = true;
      return true;
    }
    return false;
  }

  try {
    const granted = await healthModule.requestPermissions(["stepCount"]);
    permissionGranted = granted;
    return granted;
  } catch {
    if (__DEV__) {
      healthAvailable = true;
      permissionGranted = true;
      return true;
    }
    return false;
  }
}

export async function getTodaySteps(): Promise<number> {
  if (__DEV__ && !healthModule) {
    return getMockSteps();
  }

  if (!healthAvailable || !permissionGranted || !healthModule) {
    return 0;
  }

  try {
    const now = new Date();
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    const samples = await healthModule.queryQuantitySamples({
      quantityType: "stepCount",
      startDate: startOfDay.toISOString(),
      endDate: now.toISOString(),
    });

    return samples.reduce((sum, s) => sum + s.quantity, 0);
  } catch {
    if (__DEV__) return getMockSteps();
    return 0;
  }
}

export async function getStepsForDate(date: Date): Promise<number> {
  if (__DEV__ && !healthModule) {
    return getMockSteps();
  }

  if (!healthAvailable || !permissionGranted || !healthModule) {
    return 0;
  }

  try {
    const startOfDay = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const endOfDay = new Date(startOfDay.getTime() + 24 * 60 * 60 * 1000 - 1);

    const samples = await healthModule.queryQuantitySamples({
      quantityType: "stepCount",
      startDate: startOfDay.toISOString(),
      endDate: endOfDay.toISOString(),
    });

    return samples.reduce((sum, s) => sum + s.quantity, 0);
  } catch {
    if (__DEV__) return getMockSteps();
    return 0;
  }
}

export function formatDate(date: Date): string {
  return date.toISOString().split("T")[0]!;
}

let mockBaseSteps = Math.floor(Math.random() * 4000) + 2000;

function getMockSteps(): number {
  mockBaseSteps = Math.min(mockBaseSteps + Math.floor(Math.random() * 300), 12000);
  return mockBaseSteps;
}
