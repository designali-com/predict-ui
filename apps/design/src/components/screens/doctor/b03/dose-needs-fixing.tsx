import { DoctorScreen, DoseForm, Panel } from "./parts"

export const title = "Dose: needs fixing"

// Figma 1270:47492: The Vitamin B12 dose form with the dose still required, and "Add a dose time" before "Add to draft".

export default function DoseNeedsFixing() {
  return (
    <DoctorScreen top={147}>
      <Panel className="gap-5">
        <DoseForm needsFixing />
      </Panel>
    </DoctorScreen>
  )
}
