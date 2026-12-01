import { ChangeFromZeroCard } from "@workspace/ui/predict/health/change-from-zero-card"

import { AskAiAction, ExplainRow, MetricExamplePage, StoryRow, cardWidth } from "./parts"

export const title = "Wrist temperature"

// Figma 1038:2186: Wrist temperature on Week. Each night as a stem from the
// watch's own baseline, then the Daily score, the Apple Watch source, What this
// measures and Ask AI.

export default function WristTemperature() {
  return (
    <MetricExamplePage title="Wrist temperature">
      <ChangeFromZeroCard className={cardWidth} />
      <StoryRow kind="daily-score-inside" scoreIndex={4} description="Counted inside by the score’s own rule." />
      <StoryRow kind="source" description="A change from its own baseline, not a thermometer." />
      <ExplainRow>
        How far your skin temperature at night sits from your watch’s own baseline. It is not your body temperature.
      </ExplainRow>
      <AskAiAction />
    </MetricExamplePage>
  )
}
