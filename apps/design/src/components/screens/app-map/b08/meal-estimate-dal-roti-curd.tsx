import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { FlowPage, GoodToKnow, ItemCard } from "./parts"

export const title = "Meal estimate (Dal, Roti, Curd)"

// Figma 915:1109: the camera's meal estimate. "We found", "Check the
// estimate.", Dal 1 bowl 180 kcal, Roti 2 240 kcal, Curd 1 cup 100 kcal, the
// note and Save meal.

const ITEMS = [
  { name: "Dal", amount: "1 bowl, 180 kcal" },
  { name: "Roti", amount: "2, 240 kcal" },
  { name: "Curd", amount: "1 cup, 100 kcal" },
]

export default function MealEstimateDalRotiCurd() {
  return (
    <FlowPage title="We found" lead="Check the estimate.">
      {ITEMS.map((item) => (
        <ItemCard key={item.name} title={item.name} text={item.amount} />
      ))}
      <GoodToKnow radius="lg" glow>
        Placeholder content for design review. Values are examples.
      </GoodToKnow>
      <PredictButton block>Save meal</PredictButton>
    </FlowPage>
  )
}
