import * as React from "react"

import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow, Hairline, LavenderCard, SwitchRow, WhitePage } from "./parts"

export const title = "White: First run / Choices"

// Figma 903:6520: first-run consent. "Your choices": Show results and Share
// with doctor, both off; Good to know and Next.
const CHOICES = ["Show results", "Share with doctor"]

export default function WhiteFirstRunChoices() {
  return (
    <WhitePage title="Your choices">
      <LavenderCard padding="none" className="p-2">
        {CHOICES.map((choice, index) => (
          <React.Fragment key={choice}>
            {index > 0 ? <Hairline /> : null}
            <SwitchRow label={choice} />
          </React.Fragment>
        ))}
      </LavenderCard>
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Next</PredictButton>
    </WhitePage>
  )
}
