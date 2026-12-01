import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow, WhiteField, WhitePage } from "./parts"

export const title = "White: First run / Code"

// Figma 903:6482: first-run code step on the white page. "Enter the code", the
// Code field (4 8 2 9 1 7), Good to know, and Verify.
export default function WhiteFirstRunCode() {
  return (
    <WhitePage title="Enter the code">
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
