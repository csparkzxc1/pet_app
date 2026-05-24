import type { CollectionItem } from "@/types";

function getCurrentSeason(): string {
  const month = new Date().getMonth();
  if (month >= 2 && month <= 4) return "spring";
  if (month >= 5 && month <= 7) return "summer";
  if (month >= 8 && month <= 10) return "autumn";
  return "winter";
}

function getCurrentTimeOfDay(): string {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 11) return "morning";
  if (hour >= 11 && hour < 17) return "afternoon";
  return "evening";
}

export function checkUnlockCondition(
  item: CollectionItem,
  totalSteps: number,
  currentStreak: number
): boolean {
  switch (item.unlock.type) {
    case "steps":
      return totalSteps >= (item.unlock.value as number);
    case "streak":
      return currentStreak >= (item.unlock.value as number);
    case "season":
      return getCurrentSeason() === item.unlock.value;
    case "time":
      return getCurrentTimeOfDay() === item.unlock.value;
    default:
      return false;
  }
}

export function getUnlockHint(item: CollectionItem): string {
  switch (item.unlock.type) {
    case "steps":
      return `누적 ${(item.unlock.value as number).toLocaleString()}보 달성`;
    case "streak":
      return `${item.unlock.value}일 연속 출석`;
    case "season": {
      const seasonNames: Record<string, string> = {
        spring: "봄",
        summer: "여름",
        autumn: "가을",
        winter: "겨울",
      };
      return `${seasonNames[item.unlock.value as string] ?? item.unlock.value}에 발견 가능`;
    }
    case "time": {
      const timeNames: Record<string, string> = {
        morning: "아침",
        afternoon: "오후",
        evening: "저녁",
      };
      return `${timeNames[item.unlock.value as string] ?? item.unlock.value} 시간대에 발견 가능`;
    }
    default:
      return "???";
  }
}
