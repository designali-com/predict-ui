import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow, SwitchList, WhitePage } from "./parts"

export const title = "Predict White / Permissions: what Predict reads"

// Figma 903:6051: what Predict reads, you choose: heart rate and sleep on,
// activity off, "Good to know" and Allow.
export default function PredictWhitePermissionsWhatPredictReads() {
  return (
    <WhitePage title="What Predict reads" lead="You choose.">
      <SwitchList
        rows={[
          { label: "Heart rate", on: true },
          { label: "Sleep", on: true },
          { label: "Activity" },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Allow</PredictButton>
    </WhitePage>
  )
}
