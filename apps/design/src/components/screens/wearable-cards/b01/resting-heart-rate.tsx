import { NightsCard } from "@workspace/ui/predict/health/nights-card"

import { AskAiAction, ExplainRow, MetricExamplePage, StoryRow, cardWidth } from "./parts"

export const title = "Resting heart rate"

// Figma 1038:1681: Resting heart rate on Week. Seven nights against the band
// of your usual so far, then the Daily score, the Apple Watch source, What this
// measures and Ask AI.

export default function RestingHeartRate() {
  return (
    <MetricExamplePage title="Resting heart rate">
      <NightsCard state="usual-so-far" className={cardWidth} />
      <StoryRow kind="daily-score-inside" scoreIndex={1} />
      <StoryRow kind="source" />
      <ExplainRow>
        The heart rate your watch records when you are still and calm. It moves with sleep, heat, illness, alcohol and
        training. A watch cannot say which.
      </ExplainRow>
      <AskAiAction />
    </MetricExamplePage>
  )
}
