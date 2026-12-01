import { GoodToKnow } from "../b01/parts"
import { MetricCard, StatTiles, WhitePage } from "./parts"

export const title = "Walking average heart rate"

// Figma 915:720: the wearable heart page for walking average, 96 bpm, in the
// usual range. The 14-day line, Low 90 / Average 96 / High 104, Good to know.
export default function WalkingAverageHeartRate() {
  return (
    <WhitePage title="Walking average">
      <MetricCard
        value="96"
        unit="bpm"
        status="In your usual range"
        points={[38.7, 23.8, 75.4, 102.1, 88.2, 80.3, 18.9, 112, 106.1, 28.8, 96.2, 8, 78.3, 21.9]}
        chartLabel="Walking average heart rate over the last 14 days, latest 96 bpm"
      />
      <StatTiles
        stats={[
          { label: "Low", value: "90" },
          { label: "Average", value: "96" },
          { label: "High", value: "104" },
        ]}
      />
      <GoodToKnow>Placeholder values for design review. Not clinically reviewed.</GoodToKnow>
    </WhitePage>
  )
}
