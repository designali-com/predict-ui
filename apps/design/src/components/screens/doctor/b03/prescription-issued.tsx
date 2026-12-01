import { ShieldCheck } from "lucide-react"

import { ActiveMedicines, DarkToast, DoctorScreen, MainAction, Panel, PanelTitle, Row } from "./parts"

export const title = "Prescription issued"

// Figma 1270:47283: Rohan's medicines after issuing: Vitamin B12 joins the active list "By you", and the toast "Issued. Each item is on Rohan's list with your name."

export default function PrescriptionIssued() {
  return (
    <DoctorScreen
      top={147}
      overlay={
        <DarkToast className="top-[682px] min-h-[74px]">
          Issued. Each item is on Rohan&rsquo;s list with your name.
        </DarkToast>
      }
    >
      <Panel>
        <PanelTitle title="Medicines" lead="Rohan K. In-app list with reminders. Not a pharmacy prescription." />
        <div role="list" aria-label="Drug allergies" className="w-full">
          <Row
            icon={<ShieldCheck aria-hidden="true" />}
            title="Drug allergies"
            description="None recorded here. Ask, other clinics too."
            meta="Add"
          />
        </div>
        <div className="flex w-full flex-col gap-1">
          <ActiveMedicines extra />
        </div>
        <MainAction>New prescription</MainAction>
      </Panel>
    </DoctorScreen>
  )
}
