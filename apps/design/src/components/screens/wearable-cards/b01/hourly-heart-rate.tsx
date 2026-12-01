import { DayStreamCard } from "@workspace/ui/predict/health/day-stream-card"

import { AskAiAction, ExplainRow, MetricExamplePage, StoryRow, cardWidth } from "./parts"

export const title = "Hourly heart rate"

// Figma 1038:1777: Hourly heart rate on Day. Yesterday hour by hour, each hour
// low to high with its average, then the Apple Watch source, What this measures
// and Ask AI.

export default function HourlyHeartRate() {
  return (
    <MetricExamplePage title="Hourly heart rate" range="day">
      <DayStreamCard className={cardWidth} />
      <StoryRow kind="source" description="Hours with readings, 23 of 24. See how sure we are." />
      <ExplainRow>
        Your heart rate through the day, from your watch. It rises with movement, stress, heat and caffeine, and falls
        as you rest.
      </ExplainRow>
      <AskAiAction />
    </MetricExamplePage>
  )
}
