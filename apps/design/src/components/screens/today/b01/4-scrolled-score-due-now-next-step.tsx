import { Screen } from "../../screen"
import { DailyScoreGlowCard, DueNowCard, LastNightRowsCard, NextStepRow, ScrolledToday } from "./parts"

export const title = "4 Scrolled: score, due now, next step"

// Figma 1104:10350: Today scrolled past the body. The Daily score ring (80),
// Due now with Magnesium trial and Lunch, the next step with Dr. Mehta, and
// Last night starting under the dock.
export default function ScrolledScoreDueNowNextStep() {
  return (
    <Screen>
      <ScrolledToday>
        <DailyScoreGlowCard />
        <DueNowCard />
        <NextStepRow />
        <LastNightRowsCard />
      </ScrolledToday>
    </Screen>
  )
}
