import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow, WhiteField, WhitePage } from "./parts"

export const title = "White: First run / You"

// Figma 903:6499: first-run "About you". Name (Shivam K.) and Birth date
// (14 / 03 / 1990) fields, Good to know, and Next.
export default function WhiteFirstRunYou() {
  return (
    <WhitePage title="About you">
      <WhiteField label="Name" autoComplete="name" defaultValue="Shivam K." />
      <WhiteField label="Birth date" autoComplete="bday" inputMode="numeric" defaultValue="14 / 03 / 1990" />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Next</PredictButton>
    </WhitePage>
  )
}
