import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow } from "../b01/parts"
import { FlowPage, SwitchList } from "./parts"

export const title = "What Predict reads (permissions)"

// Figma 915:3734: first run, what Predict reads: heart rate and sleep on,
// activity off, a Good to know note and Allow.

export default function WhatPredictReadsPermissions() {
  return (
    <FlowPage title="What Predict reads">
      <SwitchList
        rows={[
          { label: "Heart rate", on: true },
          { label: "Sleep", on: true },
          { label: "Activity" },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Allow</PredictButton>
    </FlowPage>
  )
}
