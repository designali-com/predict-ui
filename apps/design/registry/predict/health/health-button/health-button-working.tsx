"use client"

import { HealthButton } from "@workspace/ui/predict/health/health-button"

export function HealthButtonWorking() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <HealthButton variant="primary" state="working" workingLabel="Syncing" />
      <HealthButton variant="glass" state="working" workingLabel="Syncing" />
    </div>
  )
}
