import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow, SummaryCard, WhitePage } from "./parts"

export const title = "Quick log / Clarify"

// Figma 903:5797: Quick log asks which one. "We were not sure.": Tea with milk
// or Tea without milk (both a small cup), Good to know, and Pick one.
export default function QuickLogClarify() {
  return (
    <WhitePage title="Which one?" lead="We were not sure.">
      <SummaryCard title="Tea with milk" detail="Small cup." />
      <SummaryCard title="Tea without milk" detail="Small cup." />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Pick one</PredictButton>
    </WhitePage>
  )
}
