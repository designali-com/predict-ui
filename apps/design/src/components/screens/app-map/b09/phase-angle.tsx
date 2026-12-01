import { MetricDetail } from "./parts"

export const title = "Phase angle"

// Figma 915:7829: Phase angle from the clinic analyser, 6.4 deg, in your usual range. A line of the last 14 days, then Low 5.8, Average 6.4, High 7.0.

export default function PhaseAngle() {
  return (
    <MetricDetail
      title="Phase angle"
      value="6.4"
      unit="deg"
      days={[84.6, 58.2, 59.1, 58.2, 8, 90.1, 82.8, 89.2, 94.7, 25.3, 41.8, 112, 110.2, 108.4]}
      low="5.8"
      average="6.4"
      high="7.0"
    />
  )
}
