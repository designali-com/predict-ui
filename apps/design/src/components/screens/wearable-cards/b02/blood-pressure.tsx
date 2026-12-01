import { PairsCard } from "@workspace/ui/predict/health/pairs-card"

import { ExplainRow, MetricPage, PageActions, SourceRow } from "./parts"

export const title = "Blood pressure"

// Figma 1038:2476: the blood pressure page by week: six home-cuff readings as
// capsules against example limits, the Home cuff source and two actions.
export default function BloodPressureScreen() {
  return (
    <MetricPage title="Blood pressure" ranges={["Week", "Month", "Year"]} defaultRange="Week">
      <PairsCard state="six-readings" className="max-w-none" />
      <SourceRow title="Home cuff" description="Entered by you. 6 readings this week." />
      <ExplainRow>
        The pressure in your arteries as your heart beats (the upper number) and between beats (the lower number), in
        mmHg.
      </ExplainRow>
      <PageActions addReading />
    </MetricPage>
  )
}
