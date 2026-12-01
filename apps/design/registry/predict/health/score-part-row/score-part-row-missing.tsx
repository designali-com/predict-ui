"use client"

import { ScorePartRow } from "@workspace/ui/predict/health/score-part-row"

export function ScorePartRowMissing() {
  return (
    <div className="w-full max-w-[342px]">
      <ScorePartRow direction="not-worn" name="Sleep" />
      <ScorePartRow direction="waiting" name="Breathing" />
    </div>
  )
}
