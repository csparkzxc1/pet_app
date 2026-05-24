import React, { useState } from "react";
import { View, Text, Pressable, TextInput, StyleSheet } from "react-native";
import * as Haptics from "expo-haptics";
import type { Mood } from "@/types";
import { useDiaryStore } from "@/stores/diaryStore";

const MOODS: { mood: Mood; emoji: string; label: string }[] = [
  { mood: "happy", emoji: "😊", label: "행복" },
  { mood: "calm", emoji: "😌", label: "평온" },
  { mood: "sad", emoji: "😢", label: "우울" },
  { mood: "angry", emoji: "😤", label: "분노" },
  { mood: "tired", emoji: "😴", label: "피곤" },
];

interface MoodPickerProps {
  onComplete?: () => void;
}

export function MoodPicker({ onComplete }: MoodPickerProps) {
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [note, setNote] = useState("");
  const addEntry = useDiaryStore((s) => s.addEntry);
  const hasEntryToday = useDiaryStore((s) => s.hasEntryToday);

  if (hasEntryToday()) {
    return (
      <View style={styles.container}>
        <Text style={styles.doneText}>오늘의 기분을 이미 기록했어요</Text>
      </View>
    );
  }

  const handleSelect = (mood: Mood) => {
    Haptics.selectionAsync();
    setSelectedMood(mood);
  };

  const handleSave = () => {
    if (!selectedMood) return;
    const today = new Date().toISOString().split("T")[0]!;
    addEntry(today, selectedMood, note.trim() || null);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    onComplete?.();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>오늘 기분이 어때요?</Text>

      <View style={styles.moodRow}>
        {MOODS.map(({ mood, emoji, label }) => (
          <Pressable
            key={mood}
            onPress={() => handleSelect(mood)}
            style={[
              styles.moodButton,
              selectedMood === mood && styles.moodButtonSelected,
            ]}
          >
            <Text style={styles.moodEmoji}>{emoji}</Text>
            <Text
              style={[
                styles.moodLabel,
                selectedMood === mood && styles.moodLabelSelected,
              ]}
            >
              {label}
            </Text>
          </Pressable>
        ))}
      </View>

      {selectedMood && (
        <>
          <TextInput
            style={styles.noteInput}
            placeholder="짧은 메모 (선택, 100자)"
            placeholderTextColor="#B0B0B0"
            value={note}
            onChangeText={(text) => setNote(text.slice(0, 100))}
            multiline
            maxLength={100}
          />
          <Pressable style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>기록하기</Text>
          </Pressable>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2D2D2D",
    marginBottom: 16,
    textAlign: "center",
  },
  moodRow: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  moodButton: {
    alignItems: "center",
    padding: 10,
    borderRadius: 16,
    backgroundColor: "#F5F5F5",
    minWidth: 56,
  },
  moodButtonSelected: {
    backgroundColor: "#D9EDE3",
    borderWidth: 2,
    borderColor: "#A8C8B8",
  },
  moodEmoji: {
    fontSize: 28,
    marginBottom: 4,
  },
  moodLabel: {
    fontSize: 12,
    color: "#8E8E93",
    fontWeight: "500",
  },
  moodLabelSelected: {
    color: "#3D8A66",
  },
  noteInput: {
    marginTop: 16,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 12,
    padding: 12,
    fontSize: 14,
    color: "#2D2D2D",
    minHeight: 60,
    textAlignVertical: "top",
    backgroundColor: "#FAFAFA",
  },
  saveButton: {
    marginTop: 12,
    backgroundColor: "#A8C8B8",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  saveButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  doneText: {
    fontSize: 14,
    color: "#8E8E93",
    textAlign: "center",
    paddingVertical: 12,
  },
});
