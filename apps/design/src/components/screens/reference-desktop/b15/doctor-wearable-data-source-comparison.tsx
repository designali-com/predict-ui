import { ChipRowsCard, DoctorPage, GoodToKnow } from "./parts"

export const title = "Doctor: wearable data / Source comparison"

// Figma 903:23053: resting heart rate from two sources, Apple Watch 58 bpm (used) and the home scale 61 bpm (different).
export default function DoctorWearableDataSourceComparison() {
  return (
    <DoctorPage title="Source comparison" lead="Resting heart rate" aside={<GoodToKnow />}>
      <ChipRowsCard
        label="Sources"
        rows={[
          { label: "Apple Watch", value: "58 bpm", chip: "Used" },
          { label: "Home scale", value: "61 bpm", chip: "Different", tone: "warning" },
        ]}
      />
    </DoctorPage>
  )
}
