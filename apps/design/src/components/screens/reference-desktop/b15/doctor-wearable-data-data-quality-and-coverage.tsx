import { ChipRowsCard, DoctorPage, GoodToKnow } from "./parts"

export const title = "Doctor: wearable data / Data quality and coverage"

// Figma 903:23103: coverage over the last 14 days, sleep and heart rate good, temperature low (6 of 14 nights).
export default function DoctorWearableDataDataQualityAndCoverage() {
  return (
    <DoctorPage title="Data quality" lead="Last 14 days" aside={<GoodToKnow />}>
      <ChipRowsCard
        label="Coverage"
        rows={[
          { label: "Sleep", value: "13 of 14 nights", chip: "Good" },
          { label: "Heart rate", value: "12 of 14 days", chip: "Good" },
          { label: "Temperature", value: "6 of 14 nights", chip: "Low", tone: "warning" },
        ]}
      />
    </DoctorPage>
  )
}
