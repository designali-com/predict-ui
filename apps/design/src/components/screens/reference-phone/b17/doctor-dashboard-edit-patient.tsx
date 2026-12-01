import { PlaceholderNote, PrimaryAction, TintField, WhitePage } from "./parts"

export const title = "Doctor dashboard / Edit patient"

// Figma 903:9264: the doctor edits Shivam K.'s name, phone and notes, then saves.
export default function DoctorDashboardEditPatient() {
  return (
    <WhitePage title="Edit patient" lead="Shivam K.">
      <TintField label="Name" defaultValue="Shivam K." />
      <TintField label="Phone" type="tel" defaultValue="+91 98765 43210" />
      <TintField label="Notes" defaultValue="Follow up in 6 weeks" />
      <PlaceholderNote />
      <PrimaryAction>Save changes</PrimaryAction>
    </WhitePage>
  )
}
