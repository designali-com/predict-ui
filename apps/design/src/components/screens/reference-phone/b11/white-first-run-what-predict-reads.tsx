import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow, Hairline, LavenderCard, SwitchRow, WhitePage } from "./parts"

export const title = "White: First run / What Predict reads"

// Figma 903:6577: What Predict reads, first run. Switches for Heart rate and
// Sleep (on) and Activity (off), a Good to know note and Allow.
export default function WhiteFirstRunWhatPredictReads() {
  return (
    <WhitePage title="What Predict reads">
      <LavenderCard padding="none" className="p-2">
        <SwitchRow label="Heart rate" defaultChecked />
        <Hairline />
        <SwitchRow label="Sleep" defaultChecked />
        <Hairline />
        <SwitchRow label="Activity" />
      </LavenderCard>
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Allow</PredictButton>
    </WhitePage>
  )
}
