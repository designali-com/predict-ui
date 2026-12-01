import { CardSpotChecks } from "@workspace/ui/predict/health/card-spot-checks"

import { ExplainRow, MetricPage, PageActions, SourceRow } from "./parts"

export const title = "Body temperature"

// Figma 1038:2903: thermometer readings, one row per place it was taken
// (mouth, armpit, ear), the Thermometer source and Ask AI.
export default function BodyTemperatureScreen() {
  return (
    <MetricPage title="Body temperature">
      <CardSpotChecks state="by-site" className="max-w-none" />
      <SourceRow title="Thermometer" description="Where it was taken is kept with the reading." />
      <ExplainRow>
        Your body temperature from a thermometer. Mouth, armpit and ear read differently, so each place keeps its own
        row.
      </ExplainRow>
      <PageActions />
    </MetricPage>
  )
}
