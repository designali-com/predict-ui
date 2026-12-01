import { DesktopField, DoctorPage, GoodToKnow, PrimaryAction } from "./parts"

export const title = "Doctor dashboard / Add patient"

// Figma 903:22476: invite a patient by phone: name, phone (+91) and birth date fields, then "Send invite".
export default function DoctorDashboardAddPatient() {
  return (
    <DoctorPage active="patients" title="Add patient" lead="Invite by phone." aside={<GoodToKnow />}>
      <DesktopField label="Name" placeholder="Patient name" />
      <DesktopField label="Phone" placeholder="+91" inputMode="tel" />
      <DesktopField label="Birth date" placeholder="DD / MM / YYYY" inputMode="numeric" />
      <div>
        <PrimaryAction>Send invite</PrimaryAction>
      </div>
    </DoctorPage>
  )
}
