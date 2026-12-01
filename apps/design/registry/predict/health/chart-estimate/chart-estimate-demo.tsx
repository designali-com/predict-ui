"use client"

import * as React from "react"

import { GlassTabs } from "@workspace/ui/components/liquid-glass/glass-tabs"
import { ChartEstimate } from "@workspace/ui/predict/health/chart-estimate"

export function ChartEstimateDemo() {
  const [range, setRange] = React.useState<"30" | "90">("30")
  return (
    <div className="flex w-full max-w-[342px] flex-col gap-6">
      <GlassTabs
        aria-label="Range"
        value={range}
        onValueChange={setRange}
        options={[
          { value: "30", label: "30 days" },
          { value: "90", label: "90 days" },
        ]}
      />
      <ChartEstimate range={range === "30" ? 30 : 90} />
    </div>
  )
}
