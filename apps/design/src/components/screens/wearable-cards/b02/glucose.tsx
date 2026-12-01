import { ByMomentCard } from "@workspace/ui/predict/health/by-moment-card"

import { ExplainRow, MetricPage, PageActions, SourceRow } from "./parts"

export const title = "Glucose"

// Figma 1038:2567: the glucose page by month: meter readings in one lane per
// moment of the day, the Meter source and two actions.
export default function GlucoseScreen() {
  return (
    <MetricPage title="Glucose" ranges={["Week", "Month", "Year"]} defaultRange="Month">
      <ByMomentCard state="by-moment" className="max-w-none" />
      <SourceRow title="Meter" description="Entered by you. Meter, sensor and lab stay apart." />
      <ExplainRow>
        The sugar in your blood, in mg/dL. It moves with food, activity, sleep and stress, so the moment of a reading
        matters.
      </ExplainRow>
      <PageActions addReading />
    </MetricPage>
  )
}
