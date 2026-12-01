import { MetricDetail } from "./parts"

export const title = "Wrist temperature deviation"

// Figma 915:3383: Wrist deviation, +0.1 C, in your usual range. A line of the last 14 days, then Low -0.4, Average +0.1, High +0.5.

export default function WristTemperatureDeviation() {
  return (
    <MetricDetail
      title="Wrist deviation"
      value="+0.1"
      unit="C"
      days={[23.3, 56.2, 68.2, 89, 26.6, 8, 34.3, 39.7, 112, 25.5, 72.6, 11.3, 45.2, 78.1]}
      low="-0.4"
      average="+0.1"
      high="+0.5"
    />
  )
}
