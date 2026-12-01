import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow } from "../b01/parts"
import { FlowPage, TintField } from "./parts"

export const title = "Enter the code (OTP)"

// Figma 915:3625: first run, enter the code: the six-digit code (4 8 2 9 1 7),
// a Good to know note and Verify.

export default function EnterTheCodeOtp() {
  return (
    <FlowPage title="Enter the code">
      <TintField
        label="Code"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={6}
        defaultValue="482917"
        className="tracking-[0.3em]"
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Verify</PredictButton>
    </FlowPage>
  )
}
