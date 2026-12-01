import { PlaceholderNote, PrimaryAction, SummaryCard, WhitePage } from "./parts"

export const title = "Doctor dashboard / Nutrition and diet"

// Figma 903:9380: Shivam K.'s protein, diet and plan, with "Edit plan".
export default function DoctorDashboardNutritionAndDiet() {
  return (
    <WhitePage title="Nutrition and diet" lead="Shivam K." back={false}>
      <SummaryCard title="Protein" detail="82 of 110 g" />
      <SummaryCard title="Diet" detail="Vegetarian" />
      <SummaryCard title="Plan" detail="Build muscle, day 4" />
      <PlaceholderNote />
      <PrimaryAction>Edit plan</PrimaryAction>
    </WhitePage>
  )
}
