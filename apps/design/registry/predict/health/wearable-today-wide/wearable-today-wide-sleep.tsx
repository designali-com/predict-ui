"use client"

import { WearableTodayWide } from "@workspace/ui/predict/health/wearable-today-wide"

export function WearableTodayWideSleep() {
  return <WearableTodayWide card="sleep" asleep={7 + 40 / 60} usual={8 + 20 / 60} />
}
