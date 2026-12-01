import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow } from "../b01/parts"
import { FlowPage, TintField } from "../b04/parts"

export const title = "Log a drink"

// Figma 915:1290: Quick log, drinks: water, 250 ml, a Good to know note and Add.

export default function LogADrink() {
  return (
    <FlowPage title="Log a drink" lead="Water, tea, coffee.">
      <TintField label="Drink" defaultValue="Water" />
      <TintField label="Amount" inputMode="numeric" defaultValue="250 ml" />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Add</PredictButton>
    </FlowPage>
  )
}
