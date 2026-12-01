import { MetricCard, PlaceholderNote, StatTiles, WhitePage } from "./parts"

export const title = "Doctor: wearable data / Metric detail with trend"

// Figma 903:9502: the patient's resting heart rate, 58 bpm, its 14-day line and Low / Average / High.
export default function DoctorWearableDataMetricDetailWithTrend() {
  return (
    <WhitePage title="Resting heart rate" back={false}>
      <MetricCard
        value="58"
        unit="bpm"
        status="In patient range"
        points={[27, 112, 112, 18, 28, 69, 15, 16, 34, 70, 13, 14, 17, 19]}
        chartLabel="Resting heart rate over the last 14 days, ending at 58 bpm."
      />
      <StatTiles
        stats={[
          { label: "Low", value: "55" },
          { label: "Average", value: "58" },
          { label: "High", value: "62" },
        ]}
      />
      <PlaceholderNote>Placeholder values. Estimated screen.</PlaceholderNote>
    </WhitePage>
  )
}
