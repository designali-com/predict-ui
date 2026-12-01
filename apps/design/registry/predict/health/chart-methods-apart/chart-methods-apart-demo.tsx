"use client"

import * as React from "react"

import { GlassTabs } from "@workspace/ui/components/liquid-glass/glass-tabs"
import { ChartMethodsApart, type ChartMethodsApartForm } from "@workspace/ui/predict/health/chart-methods-apart"

export function ChartMethodsApartDemo() {
  const [form, setForm] = React.useState<ChartMethodsApartForm>("total")
  return (
    <div className="flex w-full max-w-[342px] flex-col gap-6">
      <GlassTabs
        aria-label="View"
        value={form}
        onValueChange={setForm}
        options={[
          { value: "total", label: "Total" },
          { value: "parts", label: "Parts" },
        ]}
      />
      <ChartMethodsApart form={form} />
    </div>
  )
}
