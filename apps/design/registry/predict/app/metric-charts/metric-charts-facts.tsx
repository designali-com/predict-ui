"use client"

import { WatchIcon } from "lucide-react"

import { MetricFact, MetricStoryRow } from "@workspace/ui/predict/app/metric-charts"
import { IconTile } from "@workspace/ui/predict/app/person-avatar"

export function MetricChartsFacts() {
  return (
    <div className="flex w-[372px] max-w-full flex-col gap-2 font-app">
      <MetricFact title="Source">Apple Watch, last night</MetricFact>
      <MetricFact title="How it is measured">The average of your slowest five minutes asleep.</MetricFact>
      <MetricStoryRow
        leading={
          <IconTile tone="white">
            <WatchIcon strokeWidth={1.5} />
          </IconTile>
        }
        title="Apple Watch"
        description="Synced 6 minutes ago"
      />
    </div>
  )
}
