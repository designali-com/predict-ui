"use client"

import { NextStepCard } from "@workspace/ui/predict/health/next-step-card"

export function NextStepCardModerateDemo() {
  return (
    <div className="w-full max-w-[382px]">
      <NextStepCard route="moderate" />
    </div>
  )
}
