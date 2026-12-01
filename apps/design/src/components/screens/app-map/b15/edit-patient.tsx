import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow, WhiteField, WhitePage } from "./parts"

export const title = "Edit patient"

// Figma 915:11672: the doctor edits Shivam K.: Name, Phone and Notes fields,
// "Good to know", and Save changes.

export default function EditPatient() {
  return (
    <WhitePage title="Edit patient" lead="Shivam K.">
      <WhiteField label="Name" defaultValue="Shivam K." autoComplete="name" />
      <WhiteField label="Phone" defaultValue="+91 98765 43210" type="tel" inputMode="tel" autoComplete="tel" />
      <WhiteField label="Notes" defaultValue="Follow up in 6 weeks" />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Save changes</PredictButton>
    </WhitePage>
  )
}
