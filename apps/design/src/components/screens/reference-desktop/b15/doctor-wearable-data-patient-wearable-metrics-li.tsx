import { DoctorPage, GoodToKnow, TableCard } from "./parts"

export const title = "Doctor: wearable data / Patient wearable metrics list"

// Figma 903:22927: the doctor's view of Shivam K.'s wearable data, a table of four metrics with the latest value and trend.
export default function DoctorWearableDataPatientWearableMetricsList() {
  return (
    <DoctorPage title="Wearable data" lead="Shivam K." aside={<GoodToKnow />}>
      <TableCard
        label="Wearable metrics"
        columns={["Metric", "Latest", "Trend"]}
        rows={[
          ["Resting heart rate", "58 bpm", "Steady"],
          ["HRV", "48 ms", "Down"],
          ["Time asleep", "7.2 h", "Steady"],
          ["Steps", "8,420", "Up"],
        ]}
      />
    </DoctorPage>
  )
}
