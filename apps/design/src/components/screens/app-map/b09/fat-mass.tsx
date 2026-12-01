import { MetricDetail } from "./parts"

export const title = "Fat mass"

// Figma 915:7669: Fat mass from the clinic analyser, 15.2 kg, in your usual range. A line of the last 14 days, then Low 14, Average 15, High 16.

export default function FatMass() {
  return (
    <MetricDetail
      title="Fat mass"
      value="15.2"
      unit="kg"
      days={[112, 38.4, 57.9, 101, 23.2, 74.8, 8, 60.4, 21.5, 48.6, 56.2, 68, 96.8, 78.2]}
      low="14"
      average="15"
      high="16"
    />
  )
}
