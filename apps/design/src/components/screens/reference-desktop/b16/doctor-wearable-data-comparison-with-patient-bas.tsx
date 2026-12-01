import { CompareCard, DoctorPage } from "./parts"

export const title = "Doctor: wearable data / Comparison with patient baseline"

// Figma 903:23216: this week against the patient's normal: HRV slightly low, resting heart rate and sleep the same.
export default function DoctorWearableDataComparisonWithPatientBaseline() {
  return (
    <DoctorPage active="dashboard" title="Against baseline" lead="This week vs their normal">
      <CompareCard
        label="This week vs their normal"
        items={[
          { label: "HRV", value: "48 vs 52 ms", status: "Slightly low", tone: "warning" },
          { label: "Resting heart rate", value: "58 vs 58 bpm", status: "Same" },
          { label: "Sleep", value: "7.2 vs 7.0 h", status: "Same" },
        ]}
      />
    </DoctorPage>
  )
}
