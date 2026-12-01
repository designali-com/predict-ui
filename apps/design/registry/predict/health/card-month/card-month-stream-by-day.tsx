"use client"

import { CardMonth } from "@workspace/ui/predict/health/card-month"

export function CardMonthStreamByDay() {
  return (
    <div className="w-full max-w-[382px]">
      <CardMonth form="stream-by-day" />
    </div>
  )
}
