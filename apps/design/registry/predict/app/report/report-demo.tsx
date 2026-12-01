"use client"

import { NumberLine, ReportStat, ReportValue } from "@workspace/ui/predict/app/report"

export function ReportDemo() {
  return (
    <div className="flex w-[370px] max-w-full flex-col gap-4 rounded-[32px] bg-lavender p-5 font-app text-foreground">
      <div className="flex flex-col gap-1">
        <p className="text-sm text-subtle">LDL cholesterol</p>
        <ReportValue value={102} unit="mg/dL" />
      </div>
      <NumberLine
        aria-label="102 mg/dL. Lab range 0 to 100."
        range={[10, 70]}
        limits={[
          { at: 10, label: "0" },
          { at: 70, label: "100" },
        ]}
        points={[{ at: 76, label: "102" }]}
      />
      <div className="flex gap-2">
        <ReportStat label="Fasting" value="12 hours" />
        <ReportStat label="Lab high" value="100" />
      </div>
    </div>
  )
}
