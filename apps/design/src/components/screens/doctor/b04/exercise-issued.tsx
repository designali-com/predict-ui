import { DarkToast, DoctorScreen } from "../b03/parts"
import { ExerciseProgrammePanel } from "./parts"

export const title = "Exercise issued"

// Figma 1270:48757: Rohan's exercise programme after issuing, with the toast "Issued. The programme is now Rohan's, with your name."

export default function ExerciseIssued() {
  return (
    <DoctorScreen
      top={147}
      overlay={
        <DarkToast className="top-[682px] min-h-[74px]">
          Issued. The programme is now Rohan&rsquo;s, with your name.
        </DarkToast>
      }
    >
      <ExerciseProgrammePanel />
    </DoctorScreen>
  )
}
