import { PlaceholderNote, TableCard, WhitePage } from "./parts"

export const title = "Doctor: wearable data / Patient wearable metrics list"

// Figma 903:9466: a table of Shivam K.'s wearable metrics with the latest reading and its trend.
export default function DoctorWearableDataPatientWearableMetricsList() {
  return (
    <WhitePage title="Wearable data" lead="Shivam K." back={false}>
      <TableCard
        caption="Wearable metrics for Shivam K."
        columns={["Metric", "Latest", "Trend"]}
        rows={[
          ["Resting heart rate", "58 bpm", "Steady"],
          ["HRV", "48 ms", "Down"],
          ["Time asleep", "7.2 h", "Steady"],
          ["Steps", "8,420", "Up"],
        ]}
      />
      <PlaceholderNote />
    </WhitePage>
  )
}
