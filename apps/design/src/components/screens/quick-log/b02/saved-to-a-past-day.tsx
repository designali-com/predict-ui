import { Screen } from "../../screen"
import { FridaySheet, QuickLogDock, SavedToast, TodayHero, WEEK_FRI } from "./parts"

export const title = "Saved to a past day"

// Figma 1101:9319: lunch added to Friday 20 November, the toast says it is marked added later.
export default function SavedToAPastDay() {
  return (
    <Screen>
      <TodayHero body={false} days={WEEK_FRI} largeDay />
      <FridaySheet />
      <SavedToast title="Lunch added to Fri 20 Nov" description="Marked added later" top={706} />
      <QuickLogDock />
    </Screen>
  )
}
