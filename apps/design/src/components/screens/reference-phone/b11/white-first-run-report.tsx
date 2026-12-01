import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow, SummaryCard, WhitePage } from "./parts"

export const title = "White: First run / Report"

// Figma 903:6663: Your report, Nov 2026. 24 markers (21 in range), 3 to watch
// (Vitamin D, ferritin, LDL), a Good to know note and See result.
export default function WhiteFirstRunReport() {
  return (
    <WhitePage title="Your report" lead="Nov 2026">
      <SummaryCard title="24 markers" detail="21 in range" />
      <SummaryCard title="3 to watch" detail="Vitamin D, ferritin, LDL" />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>See result</PredictButton>
    </WhitePage>
  )
}
