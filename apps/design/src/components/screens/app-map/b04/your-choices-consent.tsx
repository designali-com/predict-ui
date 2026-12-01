import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow } from "../b01/parts"
import { FlowPage, SwitchList } from "./parts"

export const title = "Your choices (consent)"

// Figma 915:3669: first run, your choices: Show results and Share with doctor,
// both off, a Good to know note and Next.

export default function YourChoicesConsent() {
  return (
    <FlowPage title="Your choices">
      <SwitchList rows={[{ label: "Show results" }, { label: "Share with doctor" }]} />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Next</PredictButton>
    </FlowPage>
  )
}
