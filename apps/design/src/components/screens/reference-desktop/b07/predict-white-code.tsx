import { DesktopPage, GoodToKnow, TintField } from "../b01/parts"
import { PrimaryAction } from "./parts"

export const title = "Predict White / Code"

// Figma 903:16033: desktop sign-in code step, a Code field, Verify, and a Good to know card.
export default function PredictWhiteCode() {
  return (
    <DesktopPage title="Enter the code" lead="Sent to +91 98765 43210." aside={<GoodToKnow />}>
      <TintField label="Code" defaultValue="4 8 2 9 1 7" />
      <div className="flex gap-3">
        <PrimaryAction>Verify</PrimaryAction>
      </div>
    </DesktopPage>
  )
}
