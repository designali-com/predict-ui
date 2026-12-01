import { DoctorScreen, MainAction, Panel, PanelTitle, PillField, SoftAction } from "../b03/parts"
import { MultiChoices } from "./parts"

export const title = "Exercise dose"

// Figma 1270:48470: Squat's dose: sets, reps and an optional time, the days (Mon, Wed, Fri), instructions, "Add to draft" and "Remove Squat".

export default function ExerciseDose() {
  return (
    <DoctorScreen top={147}>
      <Panel className="gap-[19px]">
        <PanelTitle title="Squat" lead="Sets and reps" />
        <div className="flex w-full gap-2">
          <PillField label="Sets" defaultValue="3" inputMode="numeric" />
          <PillField label="Reps" defaultValue="10" inputMode="numeric" />
          <PillField label="Time" placeholder="Optional" />
        </div>
        <MultiChoices
          label="Days"
          options={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
          value={["Mon", "Wed", "Fri"]}
          compact
        />
        <PillField label="Instructions for the patient (optional)" placeholder="Instructions" className="w-full" />
        <MainAction>Add to draft</MainAction>
        <SoftAction>Remove Squat</SoftAction>
      </Panel>
    </DoctorScreen>
  )
}
