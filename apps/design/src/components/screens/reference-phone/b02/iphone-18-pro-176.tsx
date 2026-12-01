import { PredictButton } from "@workspace/ui/predict/app"

import { PanelScene, SetupSelect, SetupStepper } from "./parts"

export const title = "iPhone 18 Pro - 176"

// Figma 903:3565: "Set up nutrition", "A few details to tune your plan.": goal
// (Build muscle), diet (Vegetarian) and a meals-a-day stepper at 4, then
// "Create plan", with the everything menu open in the dock.
export default function IPhone18Pro176() {
  return (
    <PanelScene dock="menu">
      <h1 className="absolute top-[187px] left-1/2 w-[248px] -translate-x-1/2 text-center text-[40px] leading-[1.1] font-normal text-foreground">
        Set up nutrition
      </h1>
      <p className="absolute top-[287px] left-1/2 w-[313px] -translate-x-1/2 text-center text-base text-foreground">
        A few details to tune your plan.
      </p>
      <div className="absolute top-[375px] left-1/2 flex w-[290px] -translate-x-1/2 flex-col gap-3">
        <SetupSelect label="Goal" options={["Build muscle", "Lose fat", "Eat healthier"]} defaultValue="Build muscle" />
        <SetupSelect label="Diet" options={["Vegetarian", "Vegan", "No preference"]} defaultValue="Vegetarian" />
        <SetupStepper label="Meals a day" defaultValue={4} />
      </div>
      <PredictButton className="absolute top-[665px] left-1/2 w-[290px] -translate-x-1/2">Create plan</PredictButton>
    </PanelScene>
  )
}
