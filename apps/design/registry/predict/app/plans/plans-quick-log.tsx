"use client"

import * as React from "react"

import { FoodQuickLog, PlanToast } from "@workspace/ui/predict/app/plans"

export function PlansQuickLog() {
  const [saved, setSaved] = React.useState<string | null>(null)
  return (
    <div className="flex min-h-[420px] w-[402px] max-w-full flex-col items-center justify-center gap-3 rounded-[35px] bg-[linear-gradient(160deg,var(--lavender),#c9b6f2_60%,var(--brand))] p-6">
      {saved !== null ? (
        <PlanToast
          className="w-[354px]"
          title={`${saved || "Meal"} saved`}
          description="About 24 g, 52 of 110 g today"
          actions={[{ label: "Undo", onClick: () => setSaved(null) }]}
        />
      ) : (
        <FoodQuickLog usual={["Dal and rice", "Curd", "Two eggs", "Roti and sabzi"]} onSave={setSaved} />
      )}
    </div>
  )
}
