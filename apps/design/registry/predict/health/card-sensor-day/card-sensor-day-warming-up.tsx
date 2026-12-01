"use client"

import { CardSensorDay } from "@workspace/ui/predict/health/card-sensor-day"

export function CardSensorDayWarmingUp() {
  return (
    <div className="w-full max-w-[382px]">
      <CardSensorDay state="warming-up" />
    </div>
  )
}
