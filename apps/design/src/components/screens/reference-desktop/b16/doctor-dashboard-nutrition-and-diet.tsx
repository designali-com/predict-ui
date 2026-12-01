import { DoctorPage, OptionCard } from "./parts"

export const title = "Doctor dashboard / Nutrition and diet"

// Figma 903:22751: Shivam K.'s nutrition: protein 82 of 110 g, vegetarian diet, "Build muscle" plan on day 4; Edit plan.
export default function DoctorDashboardNutritionAndDiet() {
  return (
    <DoctorPage active="nutrition" title="Nutrition and diet" lead="Shivam K." primary="Edit plan">
      <OptionCard title="Protein" text="82 of 110 g" />
      <OptionCard title="Diet" text="Vegetarian" />
      <OptionCard title="Plan" text="Build muscle, day 4" />
    </DoctorPage>
  )
}
