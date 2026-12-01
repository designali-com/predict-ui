import { CardSlowTrend } from "@workspace/ui/predict/health/card-slow-trend"

import { ExplainRow, MetricPage, PageActions, SourceRow } from "./parts"

export const title = "Weight"

// Figma 1038:2728: the weight page by month: five weeks of weigh-ins around
// each week's middle, the Home scale source and two actions.
export default function WeightScreen() {
  return (
    <MetricPage title="Weight" ranges={["Week", "Month", "Year"]} defaultRange="Month">
      <CardSlowTrend state="six-weeks" className="max-w-none" />
      <SourceRow title="Home scale" description="Nothing since Monday. Open Predict near the scale." />
      <ExplainRow>
        Your body weight on a scale. It moves day to day with water and food, so the middle of each week says more than
        one weigh-in.
      </ExplainRow>
      <PageActions addReading />
    </MetricPage>
  )
}
