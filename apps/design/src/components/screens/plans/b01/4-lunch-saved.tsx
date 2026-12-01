import { NutritionToday, PlansScene, SavedToast } from "./parts"

export const title = "4 Lunch saved"

// Figma 1278:55959: Nutrition today with the "Lunch saved" toast, Undo and Edit, over the plan.
export default function LunchSaved() {
  return (
    <PlansScene>
      <NutritionToday />
      <SavedToast />
    </PlansScene>
  )
}
