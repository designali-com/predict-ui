import { SetupPage, SetupSelect, SetupStepper } from "./parts"

export const title = "Set up nutrition plan"

// Figma 915:12385: "Set up nutrition" on Twin: goal (Build muscle), diet
// (Vegetarian) and a meals-a-day stepper at 4, then "Create plan".
export default function SetUpNutritionPlan() {
  return (
    <SetupPage title="Set up nutrition" lead="A few details to tune your plan." action="Create plan">
      <SetupSelect label="Goal" options={["Build muscle", "Lose fat", "Eat healthier"]} defaultValue="Build muscle" />
      <SetupSelect label="Diet" options={["Vegetarian", "Vegan", "No preference"]} defaultValue="Vegetarian" />
      <SetupStepper label="Meals a day" defaultValue={4} />
    </SetupPage>
  )
}
