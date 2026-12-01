import { Screen } from "../../screen"
import { DailyScoreRow, GlowCard, MetricCard, MetricPage, NightsRow, SourceRow, UsualWeekPlot } from "./parts"

export const title = "7 Your usual, once"

// Figma 1273:50886: night 14. The usual range appears for the first time (55
// to 62), all 14 nights are in, and the measure joins the Daily score.

export default function YourUsualOnce() {
  return (
    <Screen>
      <MetricPage>
        <MetricCard
          value="58"
          sentence="Your usual range so far is 55 to 62. Now Predict can tell you when a night is different."
        >
          <UsualWeekPlot />
        </MetricCard>
        <GlowCard>
          <h2 className="text-[15px] leading-[1.2] font-medium text-brand dark:text-primary">14 of 14 nights</h2>
          <NightsRow soFar={14} />
          <DailyScoreRow />
          <SourceRow>14 nights. Not a diagnosis. See how sure we are.</SourceRow>
        </GlowCard>
      </MetricPage>
    </Screen>
  )
}
