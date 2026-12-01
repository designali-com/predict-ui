import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow } from "../b01/parts"
import { SummaryCard, WhitePage } from "./parts"

export const title = "Your report (summary)"

// Figma 915:3830: the first report, Nov 2026. 24 markers with 21 in range,
// 3 to watch (Vitamin D, ferritin, LDL), Good to know, and See result.
export default function YourReportSummary() {
  return (
    <WhitePage title="Your report" lead="Nov 2026">
      <SummaryCard title="24 markers" detail="21 in range" />
      <SummaryCard title="3 to watch" detail="Vitamin D, ferritin, LDL" />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>See result</PredictButton>
    </WhitePage>
  )
}
