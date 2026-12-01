import { ShieldCheck } from "lucide-react"

import { ActiveMedicines, DoctorScreen, MainAction, Panel, PanelTitle, Row } from "./parts"

export const title = "Medicines"

// Figma 1270:46687: Rohan's medicines: drug allergies to add, the active list with who started each, and "New prescription".

export default function Medicines() {
  return (
    <DoctorScreen top={147}>
      <Panel>
        <PanelTitle title="Medicines" lead="Rohan K. In-app list with reminders. Not a pharmacy prescription." />
        <div role="list" aria-label="Drug allergies" className="w-full rounded-[24px] bg-lavender p-2">
          <Row
            icon={<ShieldCheck aria-hidden="true" />}
            title="Drug allergies"
            description="None recorded here. Ask, other clinics too."
            meta="Add"
          />
        </div>
      </Panel>
      <Panel className="gap-1">
        <ActiveMedicines />
        <MainAction className="mt-2">New prescription</MainAction>
      </Panel>
    </DoctorScreen>
  )
}
