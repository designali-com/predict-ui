import { NutritionToday, PlansScene } from "./parts"

export const title = "2 Nutrition today"

// Figma 1278:55690: Nutrition today, the day's meals against the 110 g protein guide, with Log a meal.
export default function NutritionTodayScreen() {
  return (
    <PlansScene>
      <NutritionToday />
    </PlansScene>
  )
}
