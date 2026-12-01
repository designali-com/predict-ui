import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { DesktopPage, GoodToKnow, TintField } from "./parts"

export const title = "Plans / Nutrition setup"

// Figma 903:11870: desktop nutrition setup, goal, diet and meals per day fields and "Create plan".
export default function PlansNutritionSetup() {
  return (
    <DesktopPage title="Set up nutrition" lead="A few details to tune your plan." aside={<GoodToKnow />}>
      <form className="flex w-full flex-col gap-5" onSubmit={(event) => event.preventDefault()}>
        <TintField label="Goal" defaultValue="Build muscle" />
        <TintField label="Diet" defaultValue="Vegetarian" />
        <TintField label="Meals per day" defaultValue="3" />
        <PredictButton type="submit" className="w-fit px-6">
          Create plan
        </PredictButton>
      </form>
    </DesktopPage>
  )
}
