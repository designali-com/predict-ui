"use client"

import { CardMonth } from "@workspace/ui/predict/health/card-month"

export function CardMonthDeviceChanged() {
  return (
    <div className="w-full max-w-[382px]">
      <CardMonth form="nights-device-changed" />
    </div>
  )
}
