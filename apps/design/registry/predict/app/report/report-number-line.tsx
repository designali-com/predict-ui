"use client"

import { NumberLine, ReportValue } from "@workspace/ui/predict/app/report"

export function ReportNumberLine() {
  return (
    <div className="flex w-[370px] max-w-full flex-col gap-4 rounded-[32px] bg-lavender p-5 font-app text-foreground">
      <ReportValue value={31} unit="ng/mL" size="lg" />
      <NumberLine
        aria-label="Vitamin D was 18 in March and is 31 now. Lab range 30 to 100."
        range={[30, 100]}
        limits={[{ at: 30, label: "30" }]}
        points={[
          { at: 12, label: "Mar, 18", align: "start" },
          { at: 36, label: "Now, 31", align: "start" },
        ]}
      />
    </div>
  )
}
