"use client"

import { ScorePartRow } from "@workspace/ui/predict/health/score-part-row"

export function ScorePartRowDemo() {
  return (
    <div className="w-full max-w-[342px]">
      <ScorePartRow direction="in-your-usual" name="Resting heart rate" value="58 bpm" usual="55 to 62" />
      <ScorePartRow direction="above" name="Temperature" value="+0.6 °C" usual="−0.3 to +0.3" />
      <ScorePartRow direction="below" name="HRV" value="38 ms" usual="42 to 61" />
    </div>
  )
}
