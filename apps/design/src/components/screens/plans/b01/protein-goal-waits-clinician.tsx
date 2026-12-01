import { NutritionToday, PlansScene } from "./parts"

export const title = "Protein goal waits (clinician)"

// Figma 1278:56921: Nutrition today without a goal number, the protein goal waiting on a kidney test or Dr. Mehta.
export default function ProteinGoalWaitsClinician() {
  return (
    <PlansScene>
      <NutritionToday
        description="About 28 g protein so far"
        noteTitle="Your goal waits on a kidney test"
        note="A protein goal depends on it. Add your latest report, or ask Dr. Mehta."
        link="Ask Dr. Mehta"
      />
    </PlansScene>
  )
}
