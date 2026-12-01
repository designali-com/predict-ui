import { AppChip } from "@workspace/ui/predict/app"

import { TwinCard, TwinPage } from "../b01/parts"
import { ScoreRing } from "../b02/parts"

export const title = "Trial in progress"

// Figma 915:12851: the trial card on Twin: "Trial in progress, day 12 of 28",
// a violet ring around 82 days, and On track.

export default function TrialInProgress() {
  return (
    <TwinPage header="back" contentClassName="pt-10">
      <TwinCard className="h-[461px] items-center justify-between">
        <div className="flex flex-col items-center gap-2.5 text-center">
          <h2 className="text-[30px] leading-9 font-medium text-foreground">Trial in progress</h2>
          <p className="text-base leading-5 text-foreground">Day 12 of 28.</p>
        </div>
        <ScoreRing value="82" unit="days" fraction={0.74} />
        <AppChip size="sm" className="h-[23px] px-2.5 font-normal text-foreground dark:text-foreground">
          On track
        </AppChip>
      </TwinCard>
    </TwinPage>
  )
}
