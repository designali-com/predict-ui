"use client"

import { Pill } from "lucide-react"

import {
  DoctorScreen,
  MainAction,
  Panel,
  PanelTitle,
  PillField,
  Row,
  SoftAction,
  SwitchRow,
} from "./parts"

export const title = "Prescription draft"

// Figma 1270:47150: The draft for Rohan: Vitamin B12 on Sun at 08:30, allergies asked, a note for the patient, "Issue to patient" or "Save draft".

export default function PrescriptionDraft() {
  return (
    <DoctorScreen top={147}>
      <Panel>
        <PanelTitle title="Draft" lead="Rohan K. Not seen by the patient until you issue it." />
        <div role="list" aria-label="Draft" className="w-full">
          <Row
            icon={<Pill aria-hidden="true" />}
            title="Vitamin B12"
            description="Dose as entered, Sun, 08:30, ongoing"
            meta="Edit"
          />
        </div>
        <SoftAction className="h-[51px]">Add another</SoftAction>
        <SwitchRow
          title="Asked about allergies"
          description="Including ones recorded at other clinics"
          defaultChecked
        />
        <PillField label="Note for the patient (optional)" placeholder="Note" tall />
        <p className="w-full text-sm leading-[1.25] text-foreground">Predict does not check interactions or allergies.</p>
        <MainAction>Issue to patient</MainAction>
        <SoftAction>Save draft</SoftAction>
      </Panel>
    </DoctorScreen>
  )
}
