"use client"

import { RangeBar } from "@workspace/ui/predict/app/indicators"

export function IndicatorsRangeBar() {
  return (
    <div className="flex w-[370px] max-w-full flex-col gap-6 rounded-[24px] bg-lavender p-6 font-app">
      <RangeBar min={50} max={130} low={70} high={99} value={102} valueLabel="102 mg/dL" limitLabel="Your lab’s limit" />
      <RangeBar min={0} max={200} high={130} value={96} limitLabel="Upper limit" />
    </div>
  )
}
