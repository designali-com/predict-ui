"use client"

import { Heart } from "lucide-react"

import { LogCard, LogCardHeader, MoodSlider, TodayScene } from "./parts"

export const title = "Mood card"

// Figma 939:1497: the pod turned into the Mood card: a slider for today's mood, set to Low.
export default function MoodCard() {
  return (
    <TodayScene pills={false} today="soft" ask="card">
      <LogCard label="Log mood">
        <LogCardHeader icon={Heart} title="Mood" />
        <p className="text-[15px] leading-[1.25] font-medium">How was your mood today?</p>
        <MoodSlider />
      </LogCard>
    </TodayScene>
  )
}
