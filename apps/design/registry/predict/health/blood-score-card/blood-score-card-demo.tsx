"use client"

import { BloodScoreCard } from "@workspace/ui/predict/health/blood-score-card"

export function BloodScoreCardDemo() {
  return <BloodScoreCard state="scored" score={68} date="12 Nov" />
}
