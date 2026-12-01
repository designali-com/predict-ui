import { Heart, Utensils } from "lucide-react"

import { CardNote, DayCard, LogRow, LoggedHeader, TintRow, TodayScene } from "./parts"

export const title = "11 No sync that day"

// Figma 1207:9106: a day the watch sent nothing. The night is missing, the
// logs are still there, and there is no score for the day.
export default function NoSyncThatDay() {
  return (
    <TodayScene bodyTop={521} day="S" dayName="Sunday, 15 November">
      <DayCard title="Sunday, 15 November">
        <TintRow checked title="Magnesium trial, day 2 of 28" text="Taken" />
        <TintRow title="No night from your Apple Watch" text="Nothing arrived for this night." />
        <LoggedHeader add={false} />
        <LogRow icon={<Utensils />} title="Lunch" text="Dal, rice, curd. About 24 g protein" />
        <LogRow icon={<Heart />} title="Mood" text="Okay" />
        <p className="w-full text-sm leading-[1.25] text-subtle">No score on this day.</p>
        <CardNote>You can add to the last seven days.</CardNote>
      </DayCard>
    </TodayScene>
  )
}
