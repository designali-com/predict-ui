import { CardNote, DayCard, TintRow, TodayScene } from "./parts"

export const title = "9 First day"

// Figma 1207:8694: the first day of Rohan's history. The watch connected and
// one night of heart rate; nothing comes before it.
export default function FirstDay() {
  return (
    <TodayScene bodyTop={371}>
      <DayCard title="Wednesday, 4 November">
        <TintRow checked title="Connect a watch" text="Done" />
        <TintRow open title="58 bpm last night" text="Night 1. One night is one night." />
        <p className="w-full text-sm leading-[1.25] text-subtle">Your history starts here. Nothing comes before it.</p>
        <CardNote>You can add to the last seven days.</CardNote>
      </DayCard>
    </TodayScene>
  )
}
