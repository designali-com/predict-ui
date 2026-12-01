import { DoctorPage, FormField, MainAction, PageCard, PageHeading } from "./parts"

export const title = "Add patient: check the number"

// Figma 1270:43714: Add patient with the name, phone and birth date fields only, before the invite is made.
export default function AddPatientCheckTheNumber() {
  return (
    <DoctorPage>
      <PageCard className="items-center">
        <PageHeading title="Add patient" lead="Invite by phone." />
        <FormField label="Name" defaultValue="Neha R." />
        <FormField label="Phone" type="tel" inputMode="tel" defaultValue="+91 98765 43210" />
        <FormField label="Birth date" inputMode="numeric" placeholder="DD / MM / YYYY" />
        <MainAction>Make invite</MainAction>
      </PageCard>
    </DoctorPage>
  )
}
