"use client"

import { GoodToKnow, LavenderCard, PageAction, PlainPage, RowDivider, SwitchRow } from "./parts"

export const title = "What Predict reads (permissions)"

// Figma 915:5236: What Predict reads, you choose. Switches for heart rate and
// sleep (on) and activity (off), a note, and Allow.
export default function WhatPredictReads() {
  return (
    <PlainPage title="What Predict reads" lead="You choose." back>
      <LavenderCard padding="none" className="p-2">
        <SwitchRow label="Heart rate" defaultChecked />
        <RowDivider />
        <SwitchRow label="Sleep" defaultChecked />
        <RowDivider />
        <SwitchRow label="Activity" />
      </LavenderCard>
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PageAction>Allow</PageAction>
    </PlainPage>
  )
}
