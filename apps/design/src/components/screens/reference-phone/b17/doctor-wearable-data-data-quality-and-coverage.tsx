import { PlaceholderNote, StatusRows, WhitePage } from "./parts"

export const title = "Doctor: wearable data / Data quality and coverage"

// Figma 903:9555: how many of the last 14 days have sleep, heart rate and temperature data.
export default function DoctorWearableDataDataQualityAndCoverage() {
  return (
    <WhitePage title="Data quality" lead="Last 14 days" back={false}>
      <StatusRows
        label="Coverage"
        rows={[
          { title: "Sleep", value: "13 of 14 nights", status: "Good" },
          { title: "Heart rate", value: "12 of 14 days", status: "Good" },
          { title: "Temperature", value: "6 of 14 nights", status: "Low", tone: "warning" },
        ]}
      />
      <PlaceholderNote />
    </WhitePage>
  )
}
