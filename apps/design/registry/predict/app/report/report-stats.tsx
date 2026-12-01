"use client"

import { ReportStat } from "@workspace/ui/predict/app/report"

export function ReportStats() {
  return (
    <div className="flex w-[370px] max-w-full gap-2 font-app">
      <ReportStat size="lg" label="March" value={18} unit="ng/mL" note="Low" valueClassName="text-subtle" />
      <ReportStat size="lg" label="Now" value={31} unit="ng/mL" note="In range" />
    </div>
  )
}
