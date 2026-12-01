import { DayTotalsCard } from "@workspace/ui/predict/health/day-totals-card"

import { AskAiAction, ExplainRow, MetricExamplePage, StoryRow, cardWidth } from "./parts"

export const title = "Steps"

// Figma 1038:2306: Steps on Week. One bar a day, yesterday solid, then the
// clinic's exercise programme, the Apple Watch source, What this measures and
// Ask AI.

export default function Steps() {
  return (
    <MetricExamplePage title="Steps">
      <DayTotalsCard className={cardWidth} />
      <StoryRow kind="plan" title="Exercise programme" description="From your clinic. 2 of 3 done this week." />
      <StoryRow kind="source" description="Counted once. Your phone is not added." />
      <ExplainRow>
        Steps your watch counted each day. When your phone counts too, Predict uses the watch and never adds the two.
      </ExplainRow>
      <AskAiAction />
    </MetricExamplePage>
  )
}
