import { Activity, Heart, Utensils } from "lucide-react"

import { DayCard, LogRow, LoggedHeader, TintRow, TodayScene } from "./parts"

export const title = "3 Day card"

// Figma 1207:7633: the ring stopped on Tuesday and its day card opened over it.
// The trial marked taken, the night asleep, and three things logged that day.
export default function DayCardScreen() {
  return (
    <TodayScene bodyTop={531} day="T" dayName="Tuesday, 24 November">
      <DayCard title="Tuesday, 24 November">
        <TintRow checked title="Magnesium trial, day 11 of 28" text="Taken" />
        <TintRow open title="8 h 20 m asleep" text="Your usual. Apple Watch" />
        <LoggedHeader />
        <LogRow icon={<Utensils />} title="Lunch" text="Dal, rice, curd. About 24 g protein" />
        <LogRow icon={<Heart />} title="Mood" text="Okay. Added later" />
        <LogRow icon={<Activity />} title="Exercise" text="Strength, 45 min, medium effort" />
      </DayCard>
    </TodayScene>
  )
}
