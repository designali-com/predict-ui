import { DoctorPage, TableCard } from "./parts"

export const title = "Doctor dashboard / Prescriptions"

// Figma 903:22866: active prescriptions as a table (vitamin D 60,000 IU weekly until Jan, Predict + daily until Feb); New prescription.
export default function DoctorDashboardPrescriptions() {
  return (
    <DoctorPage active="prescriptions" title="Prescriptions" lead="Active" primary="New prescription">
      <TableCard
        label="Active prescriptions"
        columns={["Medicine", "Dose", "Until"]}
        rows={[
          ["Vitamin D", "60,000 IU weekly", "Jan"],
          ["Predict +", "1 scoop daily", "Feb"],
        ]}
      />
    </DoctorPage>
  )
}
