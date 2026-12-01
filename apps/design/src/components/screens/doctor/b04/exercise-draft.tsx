import { Activity } from "lucide-react"

import { DoctorScreen, Row } from "../b03/parts"
import { DraftPanel } from "./parts"

export const title = "Exercise draft"

// Figma 1270:48595: the exercise draft for Rohan K.: Squat 3 x 10 on Mon, Wed, Fri, "Add another", a note, "Issue to patient" and "Save draft".

export default function ExerciseDraft() {
  return (
    <DoctorScreen top={147}>
      <DraftPanel
        item={
          <Row
            icon={<Activity aria-hidden="true" />}
            title="Squat"
            description="3 x 10, Mon, Wed, Fri"
            meta="Edit"
          />
        }
      />
    </DoctorScreen>
  )
}
