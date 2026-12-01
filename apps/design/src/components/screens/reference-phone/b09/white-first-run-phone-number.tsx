import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow, TintField, WhitePage } from "./parts"

export const title = "White: First run / Phone number"

// Figma 903:6465: first run, your number: the tinted Phone field with
// +91 98765 43210, "Good to know" and Send code.
export default function WhiteFirstRunPhoneNumber() {
  return (
    <WhitePage title="Your number">
      <div className="w-full">
        <TintField label="Phone" type="tel" inputMode="tel" defaultValue="+91 98765 43210" />
      </div>
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Send code</PredictButton>
    </WhitePage>
  )
}
