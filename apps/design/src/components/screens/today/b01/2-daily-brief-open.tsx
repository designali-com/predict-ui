"use client"

import * as React from "react"

import { CardHeading, PredictButton, VioletBackdrop } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { CardTextButton, GlowCard, InsetCard, InsetText, TodayDock, TodayHero } from "./parts"

export const title = "2 Daily brief, open"

// Figma 1101:9907: the daily brief opened over the hero. One thing to do (Mark
// taken), the next step with Dr. Mehta, and Ease offered after a short night.
export default function DailyBriefOpen() {
  const [marked, setMarked] = React.useState(false)
  return (
    <Screen>
      <VioletBackdrop />
      <TodayHero expanded body={false} />
      <GlowCard
        role="dialog"
        aria-label="Daily brief"
        className="absolute top-[240px] left-[28px] z-10 items-center gap-4"
      >
        <div className="flex w-full items-start justify-between">
          <CardHeading title="Daily brief" description="One thing to do, two to know." className="ps-0" />
          <CardTextButton className="my-0 -mt-3">Close</CardTextButton>
        </div>
        <div className="flex w-full flex-col gap-1.5">
          <InsetCard title="Magnesium trial, day 12 of 28">
            <InsetText>{marked ? "You started it. Marked for today." : "You started it. Not marked today."}</InsetText>
            <PredictButton size="md" block onClick={() => setMarked((m) => !m)}>
              {marked ? "Undo" : "Mark taken"}
            </PredictButton>
          </InsetCard>
          <InsetCard title="Next step: Ask Dr. Mehta about LDL" className="gap-1">
            <InsetText>Thu 3 Dec, 10:30 am. From your 12 Nov report.</InsetText>
          </InsetCard>
          <InsetCard title="Ease is there if you want it" className="gap-2">
            <InsetText>Sleep was 7 h 40 m, 40 min under your usual. You might keep effort easy today.</InsetText>
            <InsetText className="text-[13px] leading-[1.25]">What changes: lighter targets and calmer reminders.</InsetText>
            <InsetText className="text-[13px] leading-[1.25]">How long: until you end it.</InsetText>
            <PredictButton
              variant="soft"
              size="md"
              block
              className="bg-background text-[15px] text-brand dark:text-primary"
            >
              Turn on Ease
            </PredictButton>
          </InsetCard>
        </div>
      </GlowCard>
      <TodayDock />
    </Screen>
  )
}
