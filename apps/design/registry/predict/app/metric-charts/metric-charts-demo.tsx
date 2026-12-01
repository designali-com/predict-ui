"use client"

import * as React from "react"

import {
  MetricExplain,
  MetricHeadline,
  MetricRangeTabs,
  MetricStoryRow,
  UsualRangeChart,
} from "@workspace/ui/predict/app/metric-charts"

const ranges = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
] as const

const week = [
  { label: "Wed", value: 60 },
  { label: "Thu", value: 57 },
  { label: "Fri", value: 59 },
  { label: "Sat", value: 62 },
  { label: "Sun", value: 56 },
  { label: "Mon", value: 58 },
  { label: "Last night", value: 58 },
]

export function MetricChartsDemo() {
  const [range, setRange] = React.useState<(typeof ranges)[number]["value"]>("week")
  return (
    <div className="flex w-[372px] max-w-full flex-col gap-4 rounded-[32px] bg-background p-4 font-app text-foreground ring-1 ring-foreground/10">
      <p className="text-[17px] font-medium">Resting heart rate</p>
      <MetricRangeTabs options={ranges} value={range} onValueChange={setRange} />
      <MetricHeadline value={58} unit="bpm" when="Last night" />
      <UsualRangeChart low={55} high={62} days={week} />
      <MetricStoryRow title="One of the five in your Daily score" description="It is in your usual range" />
      <MetricExplain>
        Your heart rate when you are still, measured while you sleep. A lower number often means better fitness.
      </MetricExplain>
    </div>
  )
}
