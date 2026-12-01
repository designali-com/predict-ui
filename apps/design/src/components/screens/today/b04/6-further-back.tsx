import { Utensils } from "lucide-react"

import { CardNote, DayCard, LogRow, LoggedHeader, TintRow, TodayScene } from "./parts"

export const title = "6 Further back"

// Figma 1207:8091: a day a week back. Nothing more can be added, so "Logged"
// stands alone; the first full daily score and the seven-day note close it.
export default function FurtherBack() {
  return (
    <TodayScene bodyTop={531}>
      <DayCard title="Tuesday, 17 November">
        <TintRow checked title="Magnesium trial, day 4 of 28" text="Taken" />
        <TintRow open title="8 h 20 m asleep" text="Apple Watch" />
        <LoggedHeader add={false} center />
        <LogRow icon={<Utensils />} title="Lunch" text="Dal, rice, curd. About 24 g protein" />
        <TintRow
          title="Daily score, 80 out of 100"
          text="Your first full one. 4 of 5 in your usual range so far. A wellness score, not a diagnosis."
        />
        <CardNote>You can add to the last seven days.</CardNote>
      </DayCard>
    </TodayScene>
  )
}
