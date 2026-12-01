"use client"

import * as React from "react"
import { ShieldCheck } from "lucide-react"

import { PredictButton, VioletBackdrop } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { AgeChips, BodyCard, EaseOnBriefCard, TodayDock, TodayHero } from "./parts"

export const title = "Steady night asks"

// Figma 1111:11929: after a steady night, a card over the Ease brief asks
// whether to end Ease or keep it on.
export default function SteadyNightAsks() {
  const [asking, setAsking] = React.useState(true)
  return (
    <Screen>
      <VioletBackdrop />
      <TodayHero />
      <AgeChips offset={60} />
      <EaseOnBriefCard className="top-[547px]" />
      {asking ? (
        <BodyCard role="dialog" aria-label="Ease is on" className="top-[562px] left-4 z-20 w-[369px]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="size-[18px]" fill="currentColor" stroke="var(--brand)" strokeWidth={1.5} />
            <p className="text-sm leading-[1.25] font-medium">Ease is on</p>
          </div>
          <p className="text-[17px] leading-[1.25] font-medium">Your last night was steady.</p>
          <p className="text-sm leading-[1.25]">Ease stays on until you end it.</p>
          <div className="flex w-full gap-2">
            <PredictButton size="md" className="w-[147px]" onClick={() => setAsking(false)}>
              End it
            </PredictButton>
            <PredictButton
              variant="soft"
              size="md"
              className="w-[147px] bg-background text-[15px] text-foreground"
              onClick={() => setAsking(false)}
            >
              Keep it on
            </PredictButton>
          </div>
        </BodyCard>
      ) : null}
      <TodayDock />
    </Screen>
  )
}
