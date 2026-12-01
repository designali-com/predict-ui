import { DoctorPage, TableCard } from "./parts"

export const title = "Doctor dashboard / Exercises"

// Figma 903:22804: exercises assigned this week as a table (squat, row, plank with sets and done); Assign exercise.
export default function DoctorDashboardExercises() {
  return (
    <DoctorPage active="exercises" title="Exercises" lead="Assigned this week" primary="Assign exercise">
      <TableCard
        label="Exercises assigned this week"
        columns={["Exercise", "Sets", "Done"]}
        rows={[
          ["Squat", "3 x 8", "Yes"],
          ["Row", "3 x 10", "Yes"],
          ["Plank", "3 x 40 s", "No"],
        ]}
      />
    </DoctorPage>
  )
}
