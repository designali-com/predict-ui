import { NutritionTodayCard, PlansPage } from "./parts"

export const title = "Plan set by a doctor"

// Figma 1278:58592: Nutrition today with targets set by Dr. Rao: the day's meals, a note
// that Predict's draft is replaced, Log a meal and Ask for a change.

export default function PlanSetByADoctor() {
  return (
    <PlansPage>
      <NutritionTodayCard />
    </PlansPage>
  )
}
