import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow } from "../b01/parts"
import { FlowPage, TintField } from "../b04/parts"

export const title = "Log vitals"

// Figma 915:1317: Quick log, vitals: blood pressure 120 / 80, pulse 64 bpm, temperature 36.8 C, a Good to know note and Save.

export default function LogVitals() {
  return (
    <FlowPage title="Log vitals" lead="Add a reading.">
      <TintField label="Blood pressure" inputMode="numeric" defaultValue="120 / 80" />
      <TintField label="Pulse" inputMode="numeric" defaultValue="64 bpm" />
      <TintField label="Temperature" inputMode="decimal" defaultValue="36.8 C" />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Save</PredictButton>
    </FlowPage>
  )
}
