import { Utensils } from "lucide-react"

import { CardNote, DayCard, LogRow, LoggedHeader, TintRow, TodayScene } from "./parts"

export const title = "10 Before your usual"

// Figma 1207:8932: a day before the usual was learnt. Sleep says how many
// nights are still to come, and the score is marked Early.
export default function BeforeYourUsual() {
  return (
    <TodayScene bodyTop={521} day="M" dayName="Monday, 9 November">
      <DayCard title="Monday, 9 November">
        <TintRow checked title="Lunch" text="Done" />
        <TintRow open title="7 h 40 m asleep" text="Still learning: 6 of 14 nights, at least 8 nights left" />
        <LoggedHeader add={false} />
        <LogRow icon={<Utensils />} title="Lunch" text="Dal, rice, curd. About 24 g protein" />
        <TintRow
          title="80 out of 100, Early"
          text="Set against your 6 nights so far, which is too few to be your usual. It can still move."
        />
        <CardNote>You can add to the last seven days.</CardNote>
      </DayCard>
    </TodayScene>
  )
}
