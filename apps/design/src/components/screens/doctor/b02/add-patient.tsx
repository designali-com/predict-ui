import { DoctorPage, FormField, MainAction, PageCard, PageHeading, SettingSwitch, CardNote } from "./parts"

export const title = "Add patient"

// Figma 1270:43424: the Add patient form (name, phone, birth date), the WhatsApp consent switch, what the patient chooses to share, and Make invite.
export default function AddPatient() {
  return (
    <DoctorPage>
      <PageCard className="items-center">
        <PageHeading title="Add patient" lead="Invite by phone." />
        <FormField label="Name" defaultValue="Neha R." />
        <FormField label="Phone" type="tel" inputMode="tel" defaultValue="+91 98765 43210" />
        <FormField label="Birth date" inputMode="numeric" placeholder="DD / MM / YYYY" />
        <SettingSwitch
          title={
            <>
              They said yes to a
              <br />
              WhatsApp message
            </>
          }
          description="Ask first. Off means QR or code only."
        />
        <CardNote title="They choose what to share">
          By data type, every switch off at first. You see their name and the invite date until they agree.
        </CardNote>
        <MainAction>Make invite</MainAction>
      </PageCard>
    </DoctorPage>
  )
}
