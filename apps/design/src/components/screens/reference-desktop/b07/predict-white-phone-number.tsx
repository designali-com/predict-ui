import { DesktopPage, GoodToKnow, TintField } from "../b01/parts"
import { PrimaryAction } from "./parts"

export const title = "Predict White / Phone number"

// Figma 903:15984: desktop sign-in phone step, a Phone field, Send code, and a Good to know card.
export default function PredictWhitePhoneNumber() {
  return (
    <DesktopPage title="Your number" lead="We will text a code." aside={<GoodToKnow />}>
      <TintField label="Phone" defaultValue="+91 98765 43210" />
      <div className="flex gap-3">
        <PrimaryAction>Send code</PrimaryAction>
      </div>
    </DesktopPage>
  )
}
