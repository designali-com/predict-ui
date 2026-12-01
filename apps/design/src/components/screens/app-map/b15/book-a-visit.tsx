import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow, WhiteField, WhitePage } from "./parts"

export const title = "Book a visit"

// Figma 915:5998: pick a time: Doctor, Date and Time fields (Dr. Mehta,
// Thu, 28 Nov, 10:30 am), "Good to know", and Continue.

export default function BookAVisit() {
  return (
    <WhitePage title="Book a visit" lead="Pick a time.">
      <WhiteField label="Doctor" defaultValue="Dr. Mehta" />
      <WhiteField label="Date" defaultValue="Thu, 28 Nov" />
      <WhiteField label="Time" defaultValue="10:30 am" />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Continue</PredictButton>
    </WhitePage>
  )
}
