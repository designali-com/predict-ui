import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow, WhiteField, WhitePage } from "./parts"

export const title = "Predict White / Code"

// Figma 903:5879: Predict White code step. "Enter the code", "Sent to +91
// 98765 43210.", the Code field (4 8 2 9 1 7), Good to know, and Verify.
export default function PredictWhiteCode() {
  return (
    <WhitePage title="Enter the code" lead="Sent to +91 98765 43210.">
      <WhiteField
        label="Code"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={6}
        defaultValue="482917"
        className="tracking-[0.35em]"
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Verify</PredictButton>
    </WhitePage>
  )
}
