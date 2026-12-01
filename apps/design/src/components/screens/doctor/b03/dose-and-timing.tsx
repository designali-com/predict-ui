import { DoctorScreen, DoseForm, Panel } from "./parts"

export const title = "Dose and timing"

// Figma 1270:46996: Vitamin B12 for Rohan: dose, unit and form, set days (Sun), first dose after breakfast at 08:30, course and instructions, "Add to draft".

export default function DoseAndTiming() {
  return (
    <DoctorScreen top={147}>
      <Panel className="gap-5">
        <DoseForm />
      </Panel>
    </DoctorScreen>
  )
}
