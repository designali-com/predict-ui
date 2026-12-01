import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow } from "../b01/parts"
import { SummaryCard, WhitePage } from "./parts"

export const title = "Is this you? (identity match)"

// Figma 915:5103: the identity match from the lab booking. Shivam K., born
// 14 Mar 1990, Good to know, then "Yes, that is me" or "Not me". (The app map
// shows this frame dimmed.)
export default function IsThisYouIdentityMatch() {
  return (
    <WhitePage title="Is this you?" lead="From your lab booking.">
      <SummaryCard title="Shivam K." detail="Born 14 Mar 1990" />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Yes, that is me</PredictButton>
      <PredictButton variant="accent" block className="text-sm leading-5">
        Not me
      </PredictButton>
    </WhitePage>
  )
}
