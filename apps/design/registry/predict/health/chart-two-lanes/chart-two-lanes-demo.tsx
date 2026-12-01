"use client"

import * as React from "react"

import { GlassTabs } from "@workspace/ui/components/liquid-glass/glass-tabs"
import { ChartTwoLanes, type ChartTwoLanesForm } from "@workspace/ui/predict/health/chart-two-lanes"

export function ChartTwoLanesDemo() {
  const [form, setForm] = React.useState<ChartTwoLanesForm>("nights")
  return (
    <div className="flex w-full max-w-[342px] flex-col gap-6">
      <GlassTabs
        aria-label="Form"
        value={form}
        onValueChange={setForm}
        options={[
          { value: "nights", label: "Nights" },
          { value: "sleep", label: "Sleep" },
          { value: "spot", label: "Spot" },
        ]}
      />
      <ChartTwoLanes form={form} />
    </div>
  )
}
