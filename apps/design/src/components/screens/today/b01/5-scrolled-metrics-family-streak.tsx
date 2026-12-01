import { Screen } from "../../screen"
import { BloodPressureTile, LastNightMarksCard, ScrolledToday, StepsTile } from "./parts"

export const title = "5 Scrolled: metrics, family, streak"

// Figma 1109:10580: Today scrolled to the metrics. Last night's five marks
// against your usual, Steps (8,420 yesterday) and Blood pressure (120/80).
export default function ScrolledMetricsFamilyStreak() {
  return (
    <Screen>
      <ScrolledToday>
        <LastNightMarksCard />
        <StepsTile />
        <BloodPressureTile />
      </ScrolledToday>
    </Screen>
  )
}
