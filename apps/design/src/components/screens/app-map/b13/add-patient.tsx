import { PredictButton } from "@workspace/ui/predict/app"

import { FlowPage, GoodToKnow, TintField } from "./parts"

export const title = "Add patient"

// Figma 915:11598: the doctor invites a patient by phone: name, phone (+91) and
// birth date, the placeholder note and Send invite.

export default function AddPatient() {
  return (
    <FlowPage title="Add patient" lead="Invite by phone.">
      <TintField label="Name" placeholder="Patient name" autoComplete="off" />
      <TintField label="Phone" type="tel" inputMode="tel" defaultValue="+91" />
      <TintField label="Birth date" placeholder="DD / MM / YYYY" inputMode="numeric" />
      <GoodToKnow radius="lg" glow>
        Placeholder content for design review. Values are examples.
      </GoodToKnow>
      <PredictButton block>Send invite</PredictButton>
    </FlowPage>
  )
}
