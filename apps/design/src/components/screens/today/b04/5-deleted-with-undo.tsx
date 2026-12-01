"use client"

import * as React from "react"
import { Activity, Heart, Utensils } from "lucide-react"

import { DayCard, LogRow, LoggedHeader, TintRow, TodayScene, UndoToast } from "./parts"

export const title = "5 Deleted, with undo"

// Figma 1207:7900: lunch deleted from Tuesday's day card. The rows close up,
// the daily score shows under them, and a toast offers Undo.
export default function DeletedWithUndo() {
  const [deleted, setDeleted] = React.useState(true)
  return (
    <TodayScene bodyTop={531} day="T" dayName="Tuesday, 24 November">
      <DayCard title="Tuesday, 24 November" className="max-h-[540px] overflow-hidden">
        <TintRow checked title="Magnesium trial, day 11 of 28" text="Taken" />
        <TintRow open title="8 h 20 m asleep" text="Your usual. Apple Watch" />
        <LoggedHeader />
        {deleted ? null : (
          <LogRow icon={<Utensils />} title="Lunch" text="Dal, rice, curd. About 24 g protein" />
        )}
        <LogRow icon={<Heart />} title="Mood" text="Okay. Added later" />
        <LogRow icon={<Activity />} title="Exercise" text="Strength, 45 min, medium effort" />
        <TintRow
          title="Daily score, 100 out of 100"
          text="5 of 5 in your usual range. A wellness score, not a diagnosis."
        />
      </DayCard>
      {deleted ? (
        <UndoToast
          className="top-[703px]"
          title="Lunch deleted"
          text="From Tuesday, 24 November"
          onAction={() => setDeleted(false)}
        />
      ) : null}
    </TodayScene>
  )
}
