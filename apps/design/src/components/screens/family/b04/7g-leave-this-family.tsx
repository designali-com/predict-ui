"use client"

import { FloatingSheet, PredictButton } from "@workspace/ui/predict/app"

import { FamilyScreen, FamilyTopBar } from "../b01/parts"
import { FactCard, ShareCard } from "./parts"

export const title = "7g Leave this family"

// Figma 1248:56632: the "Leave this family?" sheet over What you share with
// Meera. What changes, who is told, then Leave and Stay.
export default function LeaveThisFamily() {
  return (
    <FamilyScreen>
      <FamilyTopBar strip="Meera sees 2 things" />
      <ShareCard shared={new Set()} />
      <FloatingSheet
        scrim={false}
        aria-labelledby="leave-family-title"
        className="inset-x-0 top-[372px] h-[616px] items-center gap-[15px] rounded-[40px] px-[30px] py-5"
      >
        <span aria-hidden="true" className="h-[7px] w-[149px] shrink-0 rounded-full bg-brand/50 dark:bg-primary/50" />
        <header className="flex w-full flex-col items-center gap-3 text-center">
          <h2 id="leave-family-title" className="text-[21px] leading-6 text-foreground">
            Leave this family?
          </h2>
          <p className="text-[15px] leading-[14px] text-foreground">Sharing ends both ways, now.</p>
        </header>
        <div className="mt-3 flex w-full flex-col gap-3">
          <FactCard title="What changes" className="rounded-[32px] p-7">
            You stop seeing Meera, Suresh and Priya, and they stop seeing you.
          </FactCard>
          <FactCard title="Who is told" className="rounded-[32px] p-7">
            Nobody. Coming back needs a new invite.
          </FactCard>
        </div>
        <div className="flex w-[321px] flex-col gap-3">
          <PredictButton variant="accent" block className="text-[15px]">
            Leave
          </PredictButton>
          <PredictButton variant="accent" block className="text-[15px] leading-5">
            Stay
          </PredictButton>
        </div>
      </FloatingSheet>
    </FamilyScreen>
  )
}
