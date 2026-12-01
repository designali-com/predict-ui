import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow, InfoCard, WhitePage } from "./parts"

export const title = "Nutrition and diet"

// Figma 915:11736: the doctor's view of Shivam K.'s nutrition: protein 82 of
// 110 g, vegetarian, plan Build muscle day 4, then Edit plan.
export default function NutritionAndDiet() {
  return (
    <WhitePage title="Nutrition and diet" lead="Shivam K." back={false}>
      <InfoCard title="Protein" text="82 of 110 g" />
      <InfoCard title="Diet" text="Vegetarian" />
      <InfoCard title="Plan" text="Build muscle, day 4" />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Edit plan</PredictButton>
    </WhitePage>
  )
}
