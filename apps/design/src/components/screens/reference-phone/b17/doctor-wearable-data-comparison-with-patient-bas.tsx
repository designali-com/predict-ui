import { PlaceholderNote, StatusRows, WhitePage } from "./parts"

export const title = "Doctor: wearable data / Comparison with patient baseline"

// Figma 903:9610: this week's HRV, resting heart rate and sleep against the patient's normal.
export default function DoctorWearableDataComparisonWithPatientBaseline() {
  return (
    <WhitePage title="Against baseline" lead="This week vs their normal" back={false}>
      <StatusRows
        label="This week against baseline"
        rows={[
          { title: "HRV", value: "48 vs 52 ms", status: "Slightly low", tone: "warning" },
          { title: "Resting heart rate", value: "58 vs 58 bpm", status: "Same" },
          { title: "Sleep", value: "7.2 vs 7.0 h", status: "Same" },
        ]}
      />
      <PlaceholderNote />
    </WhitePage>
  )
}
