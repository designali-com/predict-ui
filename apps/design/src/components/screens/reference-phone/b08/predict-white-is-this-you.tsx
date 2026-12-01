import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow, SoftAction, SummaryCard, WhitePage } from "./parts"

export const title = "Predict White / Is this you?"

// Figma 903:5897: the identity match from the lab booking. Shivam K., born
// 14 Mar 1990, Good to know, then "Yes, that is me" or "Not me".
export default function PredictWhiteIsThisYou() {
  return (
    <WhitePage title="Is this you?" lead="From your lab booking.">
      <SummaryCard title="Shivam K." detail="Born 14 Mar 1990" />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Yes, that is me</PredictButton>
      <SoftAction>Not me</SoftAction>
    </WhitePage>
  )
}
