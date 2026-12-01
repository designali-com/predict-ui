import { PlaceholderNote, StatusRows, WhitePage } from "./parts"

export const title = "Doctor: wearable data / Source comparison"

// Figma 903:9534: resting heart rate from the Apple Watch (used) against the home scale (different).
export default function DoctorWearableDataSourceComparison() {
  return (
    <WhitePage title="Source comparison" lead="Resting heart rate" back={false}>
      <StatusRows
        label="Sources"
        rows={[
          { title: "Apple Watch", value: "58 bpm", status: "Used" },
          { title: "Home scale", value: "61 bpm", status: "Different", tone: "warning" },
        ]}
      />
      <PlaceholderNote />
    </WhitePage>
  )
}
