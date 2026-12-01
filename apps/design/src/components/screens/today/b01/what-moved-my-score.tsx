import { VioletBackdrop } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import {
  CardTextButton,
  DailyBriefCard,
  FiveMarks,
  GlowCard,
  InsetCard,
  InsetText,
  TodayDock,
  TodayHero,
} from "./parts"

export const title = "What moved my score"

// Figma 1111:12151: the Daily score opened over the hero. 80 out of 100 from
// Apple Watch, the five marks, what was in range and how sure we are.
export default function WhatMovedMyScore() {
  return (
    <Screen>
      <TodayHero expanded bodyTop={458} />
      <DailyBriefCard className="top-[702px]" />
      <GlowCard
        role="dialog"
        aria-label="Daily score"
        className="absolute top-[242px] left-1/2 z-10 -translate-x-1/2 items-center gap-4"
      >
        <div className="flex w-full items-center justify-between px-2.5">
          <h2 className="text-[21px] leading-[1.25]">Daily score</h2>
          <CardTextButton>Close</CardTextButton>
        </div>
        <div className="flex w-full flex-col gap-1 ps-2.5 leading-[1.25] text-subtle">
          <p className="text-[17px] font-medium">80 out of 100. Apple Watch</p>
          <p className="text-xs">A wellness score, not a diagnosis.</p>
        </div>
        <FiveMarks />
        <InsetCard title="Four in your usual range so far" className="gap-1 py-[11px]">
          <InsetText>Resting heart rate 58 bpm. HRV SDNN 62 ms. Breathing 14 a minute. Wrist temperature +0.1 °C.</InsetText>
        </InsetCard>
        <InsetCard title="How sure we are" className="gap-1 py-[11px]">
          <InsetText>Your usual so far, 21 of 28 nights, one Apple Watch.</InsetText>
        </InsetCard>
      </GlowCard>
      <VioletBackdrop variant="fade" className="z-30" />
      <TodayDock />
    </Screen>
  )
}
