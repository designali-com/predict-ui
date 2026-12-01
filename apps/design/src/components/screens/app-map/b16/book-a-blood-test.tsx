import { PredictButton } from "@workspace/ui/predict/app"

import { SummaryCard } from "../b05/parts"
import { GoodToKnow, WhitePage } from "./parts"

export const title = "Book a blood test"

// Figma 915:6091: Care, booking a blood test. Home collection (from Rs 999, in
// 24 hours) or a lab visit, "Good to know" and Choose.

export default function BookABloodTest() {
  return (
    <WhitePage title="Book a blood test" lead="Home or lab.">
      <SummaryCard title="Home collection" detail="From Rs 999, in 24 hours." />
      <SummaryCard title="Lab visit" detail="Walk in any day." />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Choose</PredictButton>
    </WhitePage>
  )
}
