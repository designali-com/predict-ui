import { Screen } from "../../screen"
import { FridaySheet, PodMenu, QuickLogDock, TodayHero, WEEK_FRI } from "./parts"

export const title = "Add to a past day"

// Figma 1101:8785: Friday 20 November picked on the ring, nothing logged, the pod open to add something.
export default function AddToAPastDay() {
  return (
    <Screen>
      <TodayHero body={false} days={WEEK_FRI} largeDay />
      <FridaySheet />
      <PodMenu tone="light" />
      <QuickLogDock tone="lavender" logOpen />
    </Screen>
  )
}
