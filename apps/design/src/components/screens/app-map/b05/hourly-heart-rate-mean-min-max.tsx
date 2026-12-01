import { GoodToKnow } from "../b01/parts"
import { MetricCard, StatTiles, WhitePage } from "./parts"

export const title = "Hourly heart rate (mean, min, max)"

// Figma 915:760: the wearable heart page for hourly heart rate, 72 bpm, in the
// usual range. The 14-day line, Low 54 / Average 72 / High 128, Good to know.
export default function HourlyHeartRateMeanMinMax() {
  return (
    <WhitePage title="Hourly heart rate">
      <MetricCard
        value="72"
        unit="bpm"
        status="In your usual range"
        points={[80.3, 112, 53.8, 52.1, 55.6, 53.8, 104.9, 46.8, 19.5, 17.7, 43.3, 8, 25.6, 27.4]}
        chartLabel="Hourly heart rate over the last 14 days, latest 72 bpm"
      />
      <StatTiles
        stats={[
          { label: "Low", value: "54" },
          { label: "Average", value: "72" },
          { label: "High", value: "128" },
        ]}
      />
      <GoodToKnow>Placeholder values for design review. Not clinically reviewed.</GoodToKnow>
    </WhitePage>
  )
}
