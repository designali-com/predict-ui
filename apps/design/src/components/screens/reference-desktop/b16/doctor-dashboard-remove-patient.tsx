import { Actions, DoctorDialog, OptionCard } from "./parts"

export const title = "Doctor dashboard / Remove patient"

// Figma 903:22582: the "Remove this patient?" dialog: Shivam K.'s access ends today, they keep their own data; Remove or Cancel.
export default function DoctorDashboardRemovePatient() {
  return (
    <DoctorDialog
      id="remove-patient"
      active="patients"
      title="Remove this patient?"
      text="They keep their own data."
      actions={<Actions primary="Remove" secondary="Cancel" />}
    >
      <OptionCard title="Shivam K." text="Access ends today." />
    </DoctorDialog>
  )
}
