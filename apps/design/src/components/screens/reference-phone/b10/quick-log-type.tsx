import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow, WhiteField, WhitePage } from "./parts"

export const title = "Quick log / Type"

// Figma 903:5730: typing a Quick log entry. "Type your entry", plain words are
// fine, the Entry field ("Two eggs and toast"), Good to know, and Log.
export default function QuickLogType() {
  return (
    <WhitePage title="Type your entry" lead="Plain words are fine.">
      <WhiteField label="Entry" defaultValue="Two eggs and toast" />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Log</PredictButton>
    </WhitePage>
  )
}
