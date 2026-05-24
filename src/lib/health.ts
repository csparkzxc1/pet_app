import { Platform } from "react-native";

export interface StepData {
  steps: number;
  date: string;
}

let healthAvailable = false;

export async function requestHealthPermissions(): Promise<boolean> {
  try {
    if (Platform.OS === "web") {
      return false;
    }
    // expo-health handles both HealthKit (iOS) and Health Connect (Android)
    // For now, we use a mock implementation for development
    // Real implementation will use expo-health when building with dev client
    healthAvailable = true;
    return true;
  } catch {
    healthAvailable = false;
    return false;
  }
}

export async function getTodaySteps(): Promise<number> {
  if (!healthAvailable && Platform.OS !== "web") {
    return 0;
  }

  // Mock data for development - replace with real expo-health calls
  if (__DEV__) {
    return Math.floor(Math.random() * 8000) + 1000;
  }

  return 0;
}

export async function getStepsForDate(date: Date): Promise<number> {
  if (!healthAvailable) {
    return 0;
  }

  if (__DEV__) {
    return Math.floor(Math.random() * 10000);
  }

  return 0;
}

export function formatDate(date: Date): string {
  return date.toISOString().split("T")[0]!;
}
