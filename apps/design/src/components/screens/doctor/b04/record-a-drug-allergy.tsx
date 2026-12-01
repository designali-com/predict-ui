import { DoctorScreen, MainAction, Panel, PanelTitle, PillField, SoftAction } from "../b03/parts"

export const title = "Record a drug allergy"

// Figma 1270:48125: "Drug allergy" for Rohan K.: the medicine and reaction fields, "Record allergy", "No known drug allergies" and what to do if the list does not load.

export default function RecordADrugAllergy() {
  return (
    <DoctorScreen top={147}>
      <Panel className="gap-5">
        <PanelTitle title="Drug allergy" lead="Rohan K." />
        <PillField label="Medicine" placeholder="Search or type a name" className="w-full [&_input]:h-[52px]" />
        <PillField label="Reaction (optional)" placeholder="What happened" className="w-full [&_input]:h-[52px]" />
        <MainAction>Record allergy</MainAction>
        <SoftAction>No known drug allergies</SoftAction>
        <p className="w-full text-[13px] leading-[1.25] text-subtle">
          If this list does not load, treat allergies as unknown and ask the patient.
        </p>
      </Panel>
    </DoctorScreen>
  )
}
