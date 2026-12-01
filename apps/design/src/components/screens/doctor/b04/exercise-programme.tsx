import { DoctorScreen } from "../b03/parts"
import { ExerciseProgrammePanel } from "./parts"

export const title = "Exercise programme"

// Figma 1270:48244: Rohan's exercise this week: Squat, Row and Plank with what he ticked, the pain scores note, and "Assign exercise".

export default function ExerciseProgramme() {
  return (
    <DoctorScreen top={147}>
      <ExerciseProgrammePanel />
    </DoctorScreen>
  )
}
