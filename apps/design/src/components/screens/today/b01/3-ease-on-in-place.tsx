"use client"

import * as React from "react"

import { AppToast, VioletBackdrop } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { AgeChips, DailyBriefCard, EaseOnBriefCard, TodayDock, TodayHero } from "./parts"

export const title = "3 Ease on, in place"

// Figma 1101:10063: Ease turned on in place. The brief now says "Ease is on",
// and a violet toast over the dock offers Undo.
export default function EaseOnInPlace() {
  const [on, setOn] = React.useState(true)
  return (
    <Screen>
      <VioletBackdrop />
      <TodayHero />
      <AgeChips />
      {on ? <EaseOnBriefCard className="top-[484px]" /> : <DailyBriefCard className="top-[484px]" />}
      {on ? (
        <AppToast className="absolute top-[703px] left-6 z-30 w-[354px] border-[1.25px] border-white/85 bg-[linear-gradient(rgb(235_229_255/0.2),rgb(235_229_255/0.2)),linear-gradient(rgb(51_0_102/0.6),rgb(51_0_102/0.6))] py-2.5 pr-3 pl-[18px] text-white shadow-[inset_0_0_30px_rgb(66_0_128/0.2),0_14px_36px_rgb(20_0_56/0.38)] dark:bg-[linear-gradient(rgb(235_229_255/0.1),rgb(235_229_255/0.1)),linear-gradient(rgb(51_0_102/0.75),rgb(51_0_102/0.75))]">
          <span className="text-[15px] font-medium">Ease is on</span>
          <button type="button"
            onClick={() => setOn(false)}
            className="flex h-11 w-12 items-center justify-center rounded-full text-[15px] font-medium outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            Undo
          </button>
        </AppToast>
      ) : null}
      <TodayDock />
    </Screen>
  )
}
