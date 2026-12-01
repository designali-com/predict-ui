import { PlaceholderNote, PrimaryAction, TableCard, WhitePage } from "./parts"

export const title = "Doctor dashboard / Exercises"

// Figma 903:9403: exercises assigned this week with sets and whether each is done, and "Assign exercise".
export default function DoctorDashboardExercises() {
  return (
    <WhitePage title="Exercises" lead="Assigned this week" back={false}>
      <TableCard
        caption="Exercises assigned this week"
        columns={["Exercise", "Sets", "Done"]}
        rows={[
          ["Squat", "3 x 8", "Yes"],
          ["Row", "3 x 10", "Yes"],
          ["Plank", "3 x 40 s", "No"],
        ]}
      />
      <PlaceholderNote />
      <PrimaryAction>Assign exercise</PrimaryAction>
    </WhitePage>
  )
}
