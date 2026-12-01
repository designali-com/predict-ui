import { Screen } from "../../screen"
import {
  AskAiButton,
  DailyScoreRow,
  GlowCard,
  MetricCard,
  MetricPage,
  SourceRow,
  UsualWeekPlot,
  WhatThisMeasures,
} from "./parts"

export const title = "2 One page for every measure"

// Figma 1273:50041: the page every measure gets. Day / Week / Month, the
// reading with one plain sentence, the week against your usual, then the
// Daily score, the source, what it measures and Ask AI.

export default function OnePageForEveryMeasure() {
  return (
    <Screen>
      <MetricPage range="week">
        <MetricCard value="58" sentence="58 bpm is inside your usual range so far, 55 to 62.">
          <UsualWeekPlot />
        </MetricCard>
        <GlowCard>
          <DailyScoreRow />
          <SourceRow>21 of the last 28 nights. See how sure we are.</SourceRow>
          <WhatThisMeasures />
          <AskAiButton />
        </GlowCard>
      </MetricPage>
    </Screen>
  )
}
