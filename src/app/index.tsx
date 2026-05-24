import React from "react";
import { Redirect } from "expo-router";
import { useCharacterStore } from "@/stores/characterStore";

export default function Index() {
  const onboardingComplete = useCharacterStore((s) => s.onboardingComplete);

  if (!onboardingComplete) {
    return <Redirect href="/onboarding/welcome" />;
  }

  return <Redirect href="/(tabs)" />;
}
