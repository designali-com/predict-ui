import { CompareCard, DoctorPage } from "./parts"

export const title = "Doctor dashboard / Patient dashboard"

// Figma 903:22622: Shivam K.'s overview: Form score 76 steady, resting heart rate and vitamin D in range, sleep short last night.
export default function DoctorDashboardPatientDashboard() {
  return (
    <DoctorPage active="dashboard" title="Shivam K." lead="Overview" primary="Message patient">
      <CompareCard
        label="Overview"
        items={[
          { label: "Form score", value: "76", status: "Steady" },
          { label: "Resting heart rate", value: "58 bpm", status: "In range" },
          { label: "Sleep", value: "7.2 h", status: "Short last night", tone: "warning" },
          { label: "Vitamin D", value: "31 ng/mL", status: "In range" },
        ]}
      />
    </DoctorPage>
  )
}
