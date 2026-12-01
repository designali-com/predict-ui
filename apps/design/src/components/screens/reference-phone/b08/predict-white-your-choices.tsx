import * as React from "react"

import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow, Hairline, LavenderCard, SwitchRow, WhitePage } from "./parts"

export const title = "Predict White / Your choices"

// Figma 903:5916: Predict White consent. "Nothing is on until you switch it
// on.": Show results, Share with doctor and Wearable data, all off; Good to
// know and Save.
const CHOICES = ["Show results", "Share with doctor", "Wearable data"]

export default function PredictWhiteYourChoices() {
  return (
    <WhitePage title="Your choices" lead="Nothing is on until you switch it on.">
      <LavenderCard padding="none" className="p-2">
        {CHOICES.map((choice, index) => (
          <React.Fragment key={choice}>
            {index > 0 ? <Hairline /> : null}
            <SwitchRow label={choice} />
          </React.Fragment>
        ))}
      </LavenderCard>
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Save</PredictButton>
    </WhitePage>
  )
}
