import { CardSensorDay } from "@workspace/ui/predict/health/card-sensor-day"

import { ExplainRow, MetricPage, PageActions, SourceRow } from "./parts"

export const title = "Glucose, sensor"

// Figma 1038:2652: a day of sensor glucose, midnight to midnight, with a gap
// where the sensor read nothing, the Sensor source and Ask AI.
export default function GlucoseSensorScreen() {
  return (
    <MetricPage title="Glucose, sensor" ranges={["Day", "Week"]} defaultRange="Day">
      <CardSensorDay state="full-day" className="max-w-none" />
      <SourceRow title="Sensor" description="On the sensor 92 % of yesterday." />
      <ExplainRow>
        A sensor reads glucose in the fluid under your skin every few minutes. It trails a finger prick by about 10 to
        15 minutes.
      </ExplainRow>
      <PageActions />
    </MetricPage>
  )
}
