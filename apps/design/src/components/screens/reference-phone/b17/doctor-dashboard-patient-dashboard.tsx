import { PlaceholderNote, PrimaryAction, StatusRows, WhitePage } from "./parts"

export const title = "Doctor dashboard / Patient dashboard"

// Figma 903:9310: Shivam K.'s overview for the doctor (Form score, resting heart rate, sleep, vitamin D) and "Message patient".
export default function DoctorDashboardPatientDashboard() {
  return (
    <WhitePage title="Shivam K." lead="Overview" back={false}>
      <StatusRows
        label="Overview"
        rows={[
          { title: "Form score", value: "76", status: "Steady" },
          { title: "Resting heart rate", value: "58 bpm", status: "In range" },
          { title: "Sleep", value: "7.2 h", status: "Short last night", tone: "warning" },
          { title: "Vitamin D", value: "31 ng/mL", status: "In range" },
        ]}
      />
      <PlaceholderNote />
      <PrimaryAction>Message patient</PrimaryAction>
    </WhitePage>
  )
}
