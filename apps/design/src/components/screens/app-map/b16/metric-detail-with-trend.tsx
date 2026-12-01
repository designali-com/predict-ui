import { GoodToKnow, MetricCard, StatTiles, WhitePage } from "./parts"

export const title = "Metric detail with trend"

// Figma 915:12017: Doctor view of a wearable metric. Resting heart rate 58 bpm,
// "In patient range", the 14-day line, Low / Average / High tiles and a
// "Good to know" card.

export default function MetricDetailWithTrend() {
  return (
    <WhitePage title="Resting heart rate" back={false}>
      <MetricCard
        value="58"
        unit="bpm"
        status="In patient range"
        points={[21.2, 111.1, 112, 12.7, 22.2, 63.8, 9.9, 10.8, 28.8, 64.7, 8, 8.9, 11.8, 13.7]}
        chartLabel="Resting heart rate over the last 14 days, latest 58 bpm."
      />
      <StatTiles
        stats={[
          { label: "Low", value: "55" },
          { label: "Average", value: "58" },
          { label: "High", value: "62" },
        ]}
      />
      <GoodToKnow>Placeholder values. Estimated screen.</GoodToKnow>
    </WhitePage>
  )
}
