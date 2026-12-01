"use client"

import { DoctorPage, TintField } from "./parts"

export const title = "Doctor dashboard / Edit patient"

// Figma 903:22529: editing Shivam K.'s details: name, phone and notes, then "Save changes".
export default function DoctorDashboardEditPatient() {
  return (
    <DoctorPage active="patients" title="Edit patient" lead="Shivam K." primary="Save changes">
      <form className="flex w-full flex-col gap-5" onSubmit={(event) => event.preventDefault()}>
        <TintField label="Name" defaultValue="Shivam K." />
        <TintField label="Phone" defaultValue="+91 98765 43210" />
        <TintField label="Notes" defaultValue="Follow up in 6 weeks" />
      </form>
    </DoctorPage>
  )
}
