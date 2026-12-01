import { ArrowUpRight } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { TopCard } from "../b02/parts"
import { StepBars, TodayPage } from "./parts"

export const title = "Still learning"

// Figma 1205:6299: Today while the usual is still being learned: last night's sleep,
// 6 of 14 nights, what night 7 earns, See the early score, steps and the next step.

const STEPS = [32, 22, 44, 15, 28, 31, 30, 32, 22, 44, 15, 28, 31, 30]

export default function StillLearning() {
  return (
    <TodayPage bodyTop={531} chips={{ muscle: [220, 372], twin: [26, 432] }} briefTop={484}>
      <TopCard>
        <div className="flex w-full flex-col gap-1.5 leading-[1.25]">
          <h2 className="text-xl font-normal">Last night, 7 h 40 m asleep</h2>
          <p className="text-sm">Still learning: 6 of 14 nights, at least 8 nights left</p>
          <p className="text-[13px] text-subtle">Apple Watch</p>
        </div>
        <p className="w-full text-[13px] leading-[1.25] text-subtle">
          Night 7 earns: which of the five measures sat outside your nights so far. Never why.
        </p>
        <PredictButton variant="accent" size="md" block className="h-10">
          See the early score
        </PredictButton>
        <p className="text-[15px] leading-[1.25]">Steps</p>
        <p className="text-[32px] leading-[1.25] font-medium tabular-nums">8,420</p>
        <StepBars bars={STEPS} label="Steps for the last 14 days" />
        <p className="text-[13px] leading-[1.25] text-subtle">Yesterday</p>
        <button
          type="button"
          className="flex w-[292px] items-center justify-between rounded-2xl text-start outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          <span className="flex w-[187px] flex-col gap-1.5">
            <span className="text-sm font-medium">Ask Dr. Mehta about LDL</span>
            <span className="text-xs">Thu, 3 Dec, video visit</span>
          </span>
          <span className="flex flex-col items-end gap-2">
            <span className="text-[11px]">10:30 am</span>
            <ArrowUpRight aria-hidden className="size-5 text-brand dark:text-primary" strokeWidth={1.5} />
          </span>
        </button>
      </TopCard>
    </TodayPage>
  )
}
