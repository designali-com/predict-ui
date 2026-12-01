import { DoctorPage, FormField, MainAction, PageCard, PageHeading } from "./parts"

export const title = "Edit patient"

// Figma 1270:44862: Edit patient for Rohan K.: name and clinic notes, what only Rohan can change, and Save changes.
export default function EditPatient() {
  return (
    <DoctorPage top={147}>
      <PageCard className="items-center">
        <PageHeading title="Edit patient" lead="Rohan K." />
        <FormField label="Name" defaultValue="Rohan K." />
        <FormField label="Notes" defaultValue="Follow up in 6 weeks" />
        <p className="w-full text-[13px] leading-[1.25] text-subtle">
          Notes stay with your clinic. Only Rohan can change their phone number.
        </p>
        <MainAction>Save changes</MainAction>
      </PageCard>
    </DoctorPage>
  )
}
