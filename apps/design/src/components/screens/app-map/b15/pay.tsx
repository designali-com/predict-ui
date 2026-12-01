import { CreditCard, FileText, Link2 } from "lucide-react"
import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow, MeasureList, WhitePage } from "./parts"

export const title = "Pay"

// Figma 915:6027: paying for a blood panel of 24 markers: Panel Rs 2,499,
// Collection Rs 0, Total Rs 2,499, "Good to know", and Pay now.

export default function Pay() {
  return (
    <WhitePage title="Pay" lead="Blood panel, 24 markers.">
      <MeasureList
        rows={[
          { icon: <FileText />, title: "Panel", meta: "Rs 2,499" },
          { icon: <Link2 />, title: "Collection", meta: "Rs 0" },
          { icon: <CreditCard />, title: "Total", meta: "Rs 2,499" },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Pay now</PredictButton>
    </WhitePage>
  )
}
