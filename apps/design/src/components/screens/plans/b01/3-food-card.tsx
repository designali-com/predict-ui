import { FoodSheet, NutritionToday, PlansScene } from "./parts"

export const title = "3 Food card"

// Figma 1278:55844: the glass food sheet risen over Nutrition today, with the usual at this hour to pick.
export default function FoodCardScreen() {
  return (
    <PlansScene dock={false}>
      <NutritionToday />
      <FoodSheet />
    </PlansScene>
  )
}
