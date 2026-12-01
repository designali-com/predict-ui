import { MetricDetail } from "./parts"

export const title = "Skeletal muscle"

// Figma 915:7749: Skeletal muscle from the clinic analyser, 31 kg, in your usual range. A line of the last 14 days, then Low 30, Average 31, High 32.

export default function SkeletalMuscle() {
  return (
    <MetricDetail
      title="Skeletal muscle"
      value="31"
      unit="kg"
      days={[8, 95.4, 86, 62.1, 106.8, 10.1, 29.8, 74.6, 70.4, 60, 93.3, 100.6, 29.8, 112]}
      low="30"
      average="31"
      high="32"
    />
  )
}
