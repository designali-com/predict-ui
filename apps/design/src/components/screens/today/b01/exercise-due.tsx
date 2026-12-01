import { Screen } from "../../screen"
import { DueNowCard, LastNightMarksCard, NextStepRow, ScrolledToday, StepsTile } from "./parts"

export const title = "Exercise due"

// Figma 1111:11767: Today scrolled with what is due on top: Due now, the next
// step with Dr. Mehta, Last night's five marks and Steps under the dock.
export default function ExerciseDue() {
  return (
    <Screen>
      <ScrolledToday>
        <DueNowCard />
        <NextStepRow />
        <LastNightMarksCard />
        <StepsTile />
      </ScrolledToday>
    </Screen>
  )
}
