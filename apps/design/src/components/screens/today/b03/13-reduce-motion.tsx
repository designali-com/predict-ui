import type * as React from "react"

import { ArrowUpRight, Check, ChevronLeft, ChevronRight, Heart, Utensils } from "lucide-react"

import { IconTile } from "@workspace/ui/predict/app/person-avatar"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { TopCard } from "../b02/parts"
import { TintRow, TodayPage } from "./parts"

export const title = "13 Reduce Motion"

// Figma 1207:7226: a past day with Reduce Motion on: the ring steps to Tuesday
// without turning, and the card shows Tue 24 November: the trial taken, the night,
// what was logged (lunch, mood) and Back to Today.

/** The week around Tuesday, left to right. */
const WEEK_AROUND_TUE = ["S", "S", "M", "W", "T", "S"]

function LogRow({ icon, title, children }: { icon: React.ReactNode; title: string; children: string }) {
  return (
    <button
      type="button"
      className="flex w-full items-center gap-3 rounded-2xl px-2.5 py-1 text-start outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
    >
      <IconTile className="size-9 rounded-full">{icon}</IconTile>
      <span className="flex min-w-0 flex-1 flex-col leading-[1.25]">
        <span className="text-[15px] font-medium">{title}</span>
        <span className="text-[13px] text-subtle">{children}</span>
      </span>
      <ChevronRight aria-hidden className="size-4 text-subtle" strokeWidth={1.5} />
    </button>
  )
}

export default function ReduceMotion() {
  return (
    <TodayPage bodyTop={568} bottom="fade" todayLabel="T" days={WEEK_AROUND_TUE}>
      <TopCard className="top-[240px]">
        <div className="flex w-full items-center justify-between">
          <PredictButton variant="accent" size="icon" aria-label="Previous day" className="size-11">
            <ChevronLeft strokeWidth={2} />
          </PredictButton>
          <h2 className="text-[17px] leading-[1.25] font-medium">Tue 24 November</h2>
          <PredictButton variant="accent" size="icon" aria-label="Next day" className="size-11">
            <ChevronRight strokeWidth={2} />
          </PredictButton>
        </div>
        <TintRow
          lead={
            <IconTile tone="white" className="size-9 rounded-full">
              <Check strokeWidth={2} />
            </IconTile>
          }
          title="Magnesium trial, day 11 of 28"
        >
          Taken
        </TintRow>
        <TintRow
          title="8 h 20 m asleep"
          trail={<ArrowUpRight aria-hidden className="size-5 text-brand dark:text-primary" strokeWidth={1.5} />}
        >
          Your usual. Apple Watch
        </TintRow>
        <div className="flex w-full items-center justify-between">
          <p className="text-[13px] leading-[1.25] text-subtle">Logged</p>
          <PredictButton variant="accent" size="sm" className="h-[42px] font-medium">
            Add something
          </PredictButton>
        </div>
        <div className="flex w-full flex-col gap-4">
          <LogRow icon={<Utensils strokeWidth={1.5} />} title="Lunch">
            Dal, rice, curd. About 24 g protein
          </LogRow>
          <LogRow icon={<Heart strokeWidth={1.5} />} title="Mood">
            Okay. Added later
          </LogRow>
        </div>
        <PredictButton variant="accent" size="md" block>
          Back to Today
        </PredictButton>
      </TopCard>
    </TodayPage>
  )
}
