"use client"

import { PlanToast } from "@workspace/ui/predict/app/plans"

export function PlansToast() {
  return (
    <div className="flex w-[402px] max-w-full flex-col items-center gap-3 rounded-[35px] bg-[linear-gradient(160deg,#ebe6fe,#c9b6f2)] p-6 font-app">
      <PlanToast
        className="w-[354px]"
        title="Lunch saved"
        description="About 24 g, 52 of 110 g today"
        actions={[{ label: "Undo" }, { label: "Edit" }]}
      />
      <PlanToast className="w-[354px]" title="Plan paused" description="It starts again on Monday" />
    </div>
  )
}
