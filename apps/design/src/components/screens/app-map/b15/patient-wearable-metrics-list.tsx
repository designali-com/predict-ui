import { GoodToKnow, MetricTable, WhitePage } from "./parts"

export const title = "Patient wearable metrics list"

// Figma 915:11978: the doctor's view of Shivam K.'s wearable data: a table
// of Metric, Latest and Trend (resting heart rate, HRV, time asleep, steps),
// then "Good to know".

export default function PatientWearableMetricsList() {
  return (
    <WhitePage title="Wearable data" lead="Shivam K." back={false}>
      <MetricTable
        label="Shivam K.'s wearable metrics"
        rows={[
          { metric: "Resting heart rate", latest: "58 bpm", trend: "Steady" },
          { metric: "HRV", latest: "48 ms", trend: "Down" },
          { metric: "Time asleep", latest: "7.2 h", trend: "Steady" },
          { metric: "Steps", latest: "8,420", trend: "Up" },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </WhitePage>
  )
}
