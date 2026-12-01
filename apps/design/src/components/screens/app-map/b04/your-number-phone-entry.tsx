import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow } from "../b01/parts"
import { FlowPage, TintField } from "./parts"

export const title = "Your number (phone entry)"

// Figma 915:3605: first run, your number: the phone field (+91 98765 43210),
// a Good to know note and Send code.

export default function YourNumberPhoneEntry() {
  return (
    <FlowPage title="Your number">
      <TintField label="Phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 98765 43210" />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Send code</PredictButton>
    </FlowPage>
  )
}
