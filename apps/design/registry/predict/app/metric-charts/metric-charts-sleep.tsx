"use client"

import { MetricHeadline, SleepStages } from "@workspace/ui/predict/app/metric-charts"

export function MetricChartsSleep() {
  return (
    <div className="flex w-[372px] max-w-full flex-col gap-4 rounded-[32px] bg-background p-4 font-app text-foreground ring-1 ring-foreground/10">
      <MetricHeadline size="md" value="7 h 40 m" when="Last night" />
      <SleepStages
        asleepMinutes={460}
        usualMinutes={430}
        usualLabel="Usual 7 h 10 m"
        start="11:20 pm"
        end="7:15 am"
        segments={[
          { stage: "awake", minutes: 10 },
          { stage: "light", minutes: 50 },
          { stage: "deep", minutes: 60 },
          { stage: "light", minutes: 70 },
          { stage: "rem", minutes: 40 },
          { stage: "awake", minutes: 5 },
          { stage: "light", minutes: 80 },
          { stage: "deep", minutes: 30 },
          { stage: "rem", minutes: 60 },
          { stage: "light", minutes: 50 },
          { stage: "awake", minutes: 10 },
        ]}
      />
    </div>
  )
}
