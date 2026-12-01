import { Screen } from "../../screen"
import { AgeChips, PodMenu, QuickLogDock, TodayHero } from "./parts"

export const title = "Pod, Reduce Transparency"

// Figma 1096:7946: with Reduce Transparency on, Today fades behind a solid white veil and the pod is a plain surface.
export default function PodReduceTransparency() {
  return (
    <Screen>
      <TodayHero />
      <AgeChips top={352} />
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-px z-[15] w-[400px] bg-white/90 backdrop-blur-[10px] dark:bg-background/90"
      />
      <PodMenu tone="solid" />
      <QuickLogDock tone="lavender" logOpen />
    </Screen>
  )
}
