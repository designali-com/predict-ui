import { LineDotsGlyph, ProgressGlyph, SectionLabel } from "@workspace/ui/predict/app"
import { WearableMetricRow } from "@workspace/ui/predict/health/wearable-metric-row"

import { Screen } from "../../screen"
import { GlowCard, MetricPage } from "./parts"

export const title = "1 All metrics"

// Figma 1273:49552: every wearable metric with its latest reading, grouped by
// Heart, HRV and Sleep. Each row has its glyph, a line, the reading and opens
// the metric's own page.

const rowClass = "max-w-none bg-transparent rounded-[20px] dark:bg-transparent"

function TimeAsleepRow() {
  return (
    <WearableMetricRow
      glyph="night-length"
      chart={<ProgressGlyph value={0.77} usual={0.86} />}
      name="Time asleep"
      caption="40 min under your usual"
      value="7 h 40 m"
      className={rowClass}
    />
  )
}

export default function AllMetrics() {
  return (
    <Screen>
      <MetricPage>
        <header className="flex w-[346px] flex-col gap-1.5 px-[9px] pb-[3px]">
          <h1 className="text-[30px] leading-9 font-medium">All metrics</h1>
          <p className="text-[15px] leading-[21px] text-subtle">Latest readings</p>
        </header>
        <GlowCard className="gap-[19px]">
          <SectionLabel className="px-0">Heart</SectionLabel>
          <div className="flex flex-col gap-[19px]">
            <WearableMetricRow glyph="nights" className={rowClass} />
            <WearableMetricRow
              glyph="spot"
              chart={<LineDotsGlyph values={[0.1, 0.3, 0.42, 0.57]} />}
              name="Walking average"
              caption="Today"
              value="96"
              unit="bpm"
              className={rowClass}
            />
            <WearableMetricRow glyph="stream" className={rowClass} />
          </div>
        </GlowCard>
        <GlowCard className="gap-[19px]">
          <SectionLabel className="px-0">HRV</SectionLabel>
          <TimeAsleepRow />
        </GlowCard>
        <GlowCard className="gap-[19px]">
          <SectionLabel className="px-0">Sleep</SectionLabel>
          <TimeAsleepRow />
        </GlowCard>
      </MetricPage>
    </Screen>
  )
}
