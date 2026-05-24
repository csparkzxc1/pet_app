import React, { useState, useMemo } from "react";
import { View, Text, Pressable, ScrollView, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useDiaryStore } from "@/stores/diaryStore";
import type { Mood } from "@/types";

const MOOD_EMOJI: Record<Mood, string> = {
  happy: "😊",
  calm: "😌",
  sad: "😢",
  angry: "😤",
  tired: "😴",
};

const MOOD_LABEL: Record<Mood, string> = {
  happy: "행복",
  calm: "평온",
  sad: "우울",
  angry: "분노",
  tired: "피곤",
};

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number): number {
  return new Date(year, month, 1).getDay();
}

export default function DiaryScreen() {
  const insets = useSafeAreaInsets();
  const entries = useDiaryStore((s) => s.entries);

  const [currentDate, setCurrentDate] = useState(new Date());
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const calendarDays = useMemo(() => {
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);
    const days: (number | null)[] = [];

    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  }, [year, month]);

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
    setSelectedDate(null);
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
    setSelectedDate(null);
  };

  const formatDateKey = (day: number) => {
    const m = String(month + 1).padStart(2, "0");
    const d = String(day).padStart(2, "0");
    return `${year}-${m}-${d}`;
  };

  const selectedEntry = selectedDate ? entries[selectedDate] : null;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingTop: insets.top + 16, paddingBottom: 40 }}
    >
      <Text style={styles.title}>기분 일기</Text>

      {/* Month Nav */}
      <View style={styles.monthNav}>
        <Pressable onPress={prevMonth} style={styles.navButton}>
          <Text style={styles.navText}>‹</Text>
        </Pressable>
        <Text style={styles.monthLabel}>
          {year}년 {month + 1}월
        </Text>
        <Pressable onPress={nextMonth} style={styles.navButton}>
          <Text style={styles.navText}>›</Text>
        </Pressable>
      </View>

      {/* Weekday Headers */}
      <View style={styles.weekRow}>
        {WEEKDAYS.map((day) => (
          <Text key={day} style={styles.weekDay}>
            {day}
          </Text>
        ))}
      </View>

      {/* Calendar Grid */}
      <View style={styles.calendarGrid}>
        {calendarDays.map((day, index) => {
          if (day === null) {
            return <View key={`empty-${index}`} style={styles.dayCell} />;
          }

          const dateKey = formatDateKey(day);
          const entry = entries[dateKey];
          const isSelected = selectedDate === dateKey;
          const isToday =
            dateKey === new Date().toISOString().split("T")[0];

          return (
            <Pressable
              key={dateKey}
              style={[
                styles.dayCell,
                isSelected && styles.dayCellSelected,
                isToday && styles.dayCellToday,
              ]}
              onPress={() => setSelectedDate(dateKey)}
            >
              {entry ? (
                <Text style={styles.dayMoodEmoji}>
                  {MOOD_EMOJI[entry.mood]}
                </Text>
              ) : (
                <Text
                  style={[
                    styles.dayNumber,
                    isToday && styles.dayNumberToday,
                  ]}
                >
                  {day}
                </Text>
              )}
            </Pressable>
          );
        })}
      </View>

      {/* Selected Entry Detail */}
      {selectedEntry && (
        <View style={styles.entryDetail}>
          <View style={styles.entryHeader}>
            <Text style={styles.entryEmoji}>
              {MOOD_EMOJI[selectedEntry.mood]}
            </Text>
            <View>
              <Text style={styles.entryMood}>
                {MOOD_LABEL[selectedEntry.mood]}
              </Text>
              <Text style={styles.entryDate}>{selectedDate}</Text>
            </View>
          </View>
          {selectedEntry.note && (
            <Text style={styles.entryNote}>{selectedEntry.note}</Text>
          )}
        </View>
      )}

      {selectedDate && !selectedEntry && (
        <View style={styles.entryDetail}>
          <Text style={styles.noEntry}>이 날의 기록이 없어요</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFDF7",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#2D2D2D",
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  monthNav: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 24,
    marginBottom: 16,
  },
  navButton: {
    padding: 8,
  },
  navText: {
    fontSize: 24,
    color: "#8E8E93",
    fontWeight: "600",
  },
  monthLabel: {
    fontSize: 17,
    fontWeight: "600",
    color: "#2D2D2D",
  },
  weekRow: {
    flexDirection: "row",
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  weekDay: {
    flex: 1,
    textAlign: "center",
    fontSize: 13,
    color: "#B0B0B0",
    fontWeight: "500",
  },
  calendarGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 16,
  },
  dayCell: {
    width: `${100 / 7}%`,
    aspectRatio: 1,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
  },
  dayCellSelected: {
    backgroundColor: "#D9EDE3",
  },
  dayCellToday: {
    borderWidth: 1.5,
    borderColor: "#A8C8B8",
  },
  dayNumber: {
    fontSize: 14,
    color: "#2D2D2D",
    fontWeight: "400",
  },
  dayNumberToday: {
    fontWeight: "700",
    color: "#3D8A66",
  },
  dayMoodEmoji: {
    fontSize: 20,
  },
  entryDetail: {
    marginHorizontal: 24,
    marginTop: 24,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "#F0F0F0",
  },
  entryHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  entryEmoji: {
    fontSize: 36,
  },
  entryMood: {
    fontSize: 17,
    fontWeight: "600",
    color: "#2D2D2D",
  },
  entryDate: {
    fontSize: 13,
    color: "#8E8E93",
    marginTop: 2,
  },
  entryNote: {
    fontSize: 14,
    color: "#4A4A4A",
    lineHeight: 22,
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#F0F0F0",
  },
  noEntry: {
    fontSize: 14,
    color: "#B0B0B0",
    textAlign: "center",
  },
});
