import { PredictButton } from "@workspace/ui/predict/app"

import { FoodCard, GoodToKnow, WhitePage } from "./parts"

export const title = "Quick log / Camera: meal"

// Figma 903:5259: what the camera found in the meal: dal, 2 rotis and curd
// with their amounts and kcal, to check before Save meal.
export default function QuickLogCameraMeal() {
  return (
    <WhitePage title="We found" lead="Check the estimate.">
      <FoodCard name="Dal" detail="1 bowl, 180 kcal" />
      <FoodCard name="Roti" detail="2, 240 kcal" />
      <FoodCard name="Curd" detail="1 cup, 100 kcal" />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Save meal</PredictButton>
    </WhitePage>
  )
}
