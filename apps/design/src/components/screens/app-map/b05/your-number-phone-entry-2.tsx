import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow } from "../b01/parts"
import { WhiteField, WhitePage } from "./parts"

export const title = "Your number (phone entry)"

// Figma 915:5055: Predict White sign in. "Your number", "We will text a code.",
// the Phone field (+91 98765 43210), Good to know, and Send code. (The app map
// shows this frame dimmed.)
export default function YourNumberPhoneEntry2() {
  return (
    <WhitePage title="Your number" lead="We will text a code.">
      <WhiteField
        label="Phone"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder="+91 98765 43210"
        className="placeholder:text-subtle"
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Send code</PredictButton>
    </WhitePage>
  )
}
