import { NightsCard } from "@workspace/ui/predict/health/nights-card"

import { AskAiAction, ExplainRow, MetricExamplePage, StoryRow, cardWidth } from "./parts"

export const title = "HRV, SDNN"

// Figma 1038:1894: HRV (SDNN) on Week. Seven nights against your usual so far,
// Sunday with no reading, then the Daily score, the Apple Watch source, What
// this measures and Ask AI.

export default function HrvSdnn() {
  return (
    <MetricExamplePage title="HRV, SDNN">
      <NightsCard state="hrv" className={cardWidth} />
      <StoryRow kind="daily-score-inside" scoreIndex={2} />
      <StoryRow kind="source" description="Short readings, SDNN method. See how sure we are." />
      <ExplainRow>
        How much the time between heartbeats varies, from short readings your watch takes at night. Compare it only with
        your own usual, and only by the same method.
      </ExplainRow>
      <AskAiAction />
    </MetricExamplePage>
  )
}
