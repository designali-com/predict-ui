"use client"

import * as React from "react"

import { PredictButton, ReportCheck, ReportStat } from "@workspace/ui/predict/app"

import { CardHeader, TwinCard } from "./parts"

// "Review your report": what was read, the optional context, Confirm. Shared by
// 3 Review and confirm and Fix the unit.
export function ReviewCard({ onFixUnit }: { onFixUnit?: () => void }) {
  return (
    <TwinCard className="gap-6">
      <CardHeader title="Review your report" detail="Nothing is saved until you confirm." />
      <div className="flex w-full flex-col gap-[9px]">
        <ReportCheck title="Name and date" description="Match your profile. Apollo Diagnostics, 12 Nov 2026." />
        <ReportCheck title="24 markers read" description="23 are clear." />
        <ReportCheck
          title="Ferritin, 88: which unit?"
          description="The page does not show it clearly. Tap to fix."
          attention
          onClick={onFixUnit ?? (() => {})}
        />
      </div>
      <div className="flex w-full flex-col gap-2.5">
        <p className="text-sm leading-[1.25] text-subtle">Before the test, if you know. Optional.</p>
        <div className="flex w-full gap-2">
          <ReportStat label="Fasting" value="12 hours" className="px-3" />
          <ReportStat label="Illness" value="None" className="px-3" />
          <ReportStat label="Medicines" value="Vitamin D" className="px-3" />
        </div>
      </div>
      <PredictButton block>Confirm</PredictButton>
    </TwinCard>
  )
}
