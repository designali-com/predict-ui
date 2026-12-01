import { Screen } from "../../screen"
import { AskAiButton, GlowCard, MetricCard, MetricPage, SourceRow, UsualMonthPlot, WhatThisMeasures } from "./parts"

export const title = "Month"

// Figma 1278:51632: the Month view of resting heart rate. 28 nights against
// the usual band, the nights without a reading as open rings under it.

export default function Month() {
  return (
    <Screen>
      <MetricPage range="month">
        <MetricCard value="58" sentence="58 bpm is inside your usual range so far, 55 to 62.">
          <UsualMonthPlot />
        </MetricCard>
        <GlowCard>
          <SourceRow>One reading a night. See how sure we are.</SourceRow>
          <WhatThisMeasures />
          <AskAiButton />
        </GlowCard>
      </MetricPage>
    </Screen>
  )
}
