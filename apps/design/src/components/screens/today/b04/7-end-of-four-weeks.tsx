import { PredictButton } from "@workspace/ui/predict/app"

import { CardNote, DayCard, TintRow, TodayScene } from "./parts"

export const title = "7 End of four weeks"

// Figma 1207:8260: the ring turned four weeks back, as far as it goes. Older
// days live in the calendar, opened from here.
export default function EndOfFourWeeks() {
  return (
    <TodayScene bodyTop={371}>
      <DayCard title="Wednesday, 28 October">
        <TintRow title="Four weeks back" text="Older days are in the calendar." />
        <PredictButton size="md" block>
          Open calendar
        </PredictButton>
        <CardNote>You can add to the last seven days.</CardNote>
      </DayCard>
    </TodayScene>
  )
}
