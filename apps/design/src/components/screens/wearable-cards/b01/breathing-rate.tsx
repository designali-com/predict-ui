import { NightsStackedCard } from "@workspace/ui/predict/health/nights-stacked-card"

import { AskAiAction, ExplainRow, MetricExamplePage, StoryRow, cardWidth } from "./parts"

export const title = "Breathing rate"

// Figma 1038:1990: Breathing rate on Month. Each night stacks a dot over its
// value inside the dashed band of your usual so far, then the Daily score, the
// Apple Watch source, What this measures and Ask AI.

export default function BreathingRate() {
  return (
    <MetricExamplePage title="Breathing rate" range="month">
      <NightsStackedCard state="usual-so-far" className={cardWidth} />
      <StoryRow kind="daily-score-inside" scoreIndex={3} />
      <StoryRow kind="source" />
      <ExplainRow>
        Breaths a minute while you sleep, from your watch. It stays steady for most people and can rise with illness or
        a hard day.
      </ExplainRow>
      <AskAiAction />
    </MetricExamplePage>
  )
}
