"use client"

import { CardBodySplit } from "@workspace/ui/predict/health/card-body-split"

export function CardBodySplitCustom() {
  return (
    <div className="w-full max-w-[382px]">
      <CardBodySplit fat={22.4} fatFree={61.8} date="2 Dec" fatFreeDetail="of which muscle 35 kg, water 45 L" />
    </div>
  )
}
