import { Plus } from "lucide-react"
import { PredictButton, StatusBar, VioletBackdrop } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"

export const title = "Coach mark: Tap the plus"

// Figma 915:869: Quick log coach mark: the plus in a lavender disc, "Tap the
// plus", "One tap opens Quick log." and Got it.
// (The frame is dimmed in the app map, marking a gap; it is built at full strength.)

export default function CoachMarkTapThePlus() {
  return (
    <Screen>
      <VioletBackdrop variant="fade" fadeHeight={114} />
      <StatusBar />
      <div className="flex flex-col gap-4 px-2.5 pt-12">
        <div className="flex w-full flex-col items-center gap-3.5 pt-[74px]">
          <span
            aria-hidden="true"
            className="flex size-[120px] items-center justify-center rounded-full bg-lavender text-brand dark:bg-white/10 dark:text-primary"
          >
            <Plus className="size-[52px]" strokeWidth={1.5} />
          </span>
          <h1 className="text-center text-[28px] leading-[34px] font-medium text-foreground">Tap the plus</h1>
          <p className="text-center text-base leading-[22px] text-subtle">One tap opens Quick log.</p>
        </div>
        <PredictButton block>Got it</PredictButton>
      </div>
    </Screen>
  )
}
