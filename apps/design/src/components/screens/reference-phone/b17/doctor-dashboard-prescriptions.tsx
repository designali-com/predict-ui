import { PlaceholderNote, PrimaryAction, TableCard, WhitePage } from "./parts"

export const title = "Doctor dashboard / Prescriptions"

// Figma 903:9435: active prescriptions with dose and end month, and "New prescription".
export default function DoctorDashboardPrescriptions() {
  return (
    <WhitePage title="Prescriptions" lead="Active" back={false}>
      <TableCard
        caption="Active prescriptions"
        columns={["Medicine", "Dose", "Until"]}
        rows={[
          ["Vitamin D", "60,000 IU weekly", "Jan"],
          ["Predict +", "1 scoop daily", "Feb"],
        ]}
      />
      <PlaceholderNote />
      <PrimaryAction>New prescription</PrimaryAction>
    </WhitePage>
  )
}
