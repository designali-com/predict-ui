import { DoctorScreen, MainAction } from "../b03/parts"
import { NutritionPanel } from "./parts"

export const title = "Nutrition plan"

// Figma 1270:48827: Rohan's nutrition and diet with no approved plan: protein so far, vegetarian diet, the Predict plan, and "Set a plan".

export default function NutritionPlan() {
  return (
    <DoctorScreen top={147}>
      <NutritionPanel
        status={{
          title: "No approved plan",
          text: "Rohan sees the Predict draft until a clinician approves one.",
        }}
      >
        <MainAction>Set a plan</MainAction>
      </NutritionPanel>
    </DoctorScreen>
  )
}
