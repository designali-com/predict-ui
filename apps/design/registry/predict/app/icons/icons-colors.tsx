"use client"

import { BloodTestIcon, ClockIcon, PredictMark } from "@workspace/ui/predict/app/icons"

export function IconsColors() {
  return (
    <div className="flex items-center gap-6 font-app">
      <PredictMark className="h-10 w-auto text-brand dark:text-primary" />
      <BloodTestIcon className="size-8 text-danger" />
      <ClockIcon className="size-8 text-subtle" />
    </div>
  )
}
