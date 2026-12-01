import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow } from "../b01/parts"
import { FlowPage, TintField } from "./parts"

export const title = "About you (name and birth date)"

// Figma 915:3645: first run, about you: name (Shivam K.) and birth date
// (14 / 03 / 1990), a Good to know note and Next.

export default function AboutYouNameAndBirthDate() {
  return (
    <FlowPage title="About you">
      <TintField label="Name" autoComplete="name" defaultValue="Shivam K." />
      <TintField label="Birth date" inputMode="numeric" autoComplete="bday" defaultValue="14 / 03 / 1990" />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Next</PredictButton>
    </FlowPage>
  )
}
