import { SleepWeekCard } from "@workspace/ui/predict/health/sleep-week-card"

import { AskAiAction, ExplainRow, MetricExamplePage, NIGHT_WEEK_MONTH, StoryRow, cardWidth } from "./parts"

export const title = "Sleep, week"

// Figma 1038:1584: Sleep's page on Week. The last seven nights from bedtime to
// wake time, then the Daily score, the magnesium trial, the Apple Watch source,
// What this measures and Ask AI.

export default function SleepWeek() {
  return (
    <MetricExamplePage title="Sleep" ranges={NIGHT_WEEK_MONTH} range="week">
      <SleepWeekCard className={cardWidth} />
      <StoryRow kind="daily-score-outside" scoreIndex={0} />
      <StoryRow kind="plan" />
      <StoryRow kind="source" description="7 of the last 7 nights. See how sure we are." />
      <ExplainRow>
        How long you slept and when, from your watch. It reads movement and heart rate, so a still, wakeful hour can
        count as sleep.
      </ExplainRow>
      <AskAiAction />
    </MetricExamplePage>
  )
}
