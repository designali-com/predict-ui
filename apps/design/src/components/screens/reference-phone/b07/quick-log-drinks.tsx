import { FlowPage, GoodToKnow, PLACEHOLDER_NOTE, PredictButton, TintField } from "./parts"

export const title = "Quick log / Drinks"

// Figma 903:5403: quick log of a drink. "Log a drink" (water, tea,
// coffee): drink Water, amount 250 ml, Good to know and Add.
export default function QuickLogDrinks() {
  return (
    <FlowPage title="Log a drink" lead="Water, tea, coffee.">
      <TintField label="Drink" defaultValue="Water" />
      <TintField label="Amount" defaultValue="250 ml" />
      <GoodToKnow>{PLACEHOLDER_NOTE}</GoodToKnow>
      <PredictButton block>Add</PredictButton>
    </FlowPage>
  )
}
