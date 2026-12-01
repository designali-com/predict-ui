"use client"

import * as React from "react"

import { VioletBackdrop } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { AgeChips, DailyBriefCard, TodayDock, TodayHero } from "./parts"

export const title = "1 Today, top"

// Figma 1101:9820: the top of Today at rest. The week on the ring, the glowing
// body with Muscle Age and Twin Age, and the closed daily brief with Mark taken.
export default function TodayTop() {
  const [marked, setMarked] = React.useState(false)
  return (
    <Screen>
      <VioletBackdrop />
      <TodayHero />
      <AgeChips />
      <DailyBriefCard className="top-[484px]" marked={marked} onMark={() => setMarked((m) => !m)} />
      <TodayDock />
    </Screen>
  )
}
