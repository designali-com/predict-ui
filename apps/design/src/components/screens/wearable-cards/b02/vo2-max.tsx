import { EstimateCard } from "@workspace/ui/predict/health/estimate-card"

import { ExplainRow, MetricPage, PageActions, SourceRow } from "./parts"

export const title = "VO2 max"

// Figma 1038:2391: the VO2 max page by year: six monthly watch estimates, the
// Apple Watch source, "What this measures" and Ask AI.
export default function Vo2MaxScreen() {
  return (
    <MetricPage title="VO2 max" ranges={["Week", "Month", "Year"]} defaultRange="Year">
      <EstimateCard state="six-months" className="max-w-none" />
      <SourceRow title="Apple Watch" description="An estimate, not a lab test. See how sure we are." />
      <ExplainRow>
        How much oxygen your body can use in hard effort, per kilogram of weight. Your watch estimates it from heart
        rate and pace outdoors.
      </ExplainRow>
      <PageActions />
    </MetricPage>
  )
}
