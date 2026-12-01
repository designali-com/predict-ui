import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow } from "../b01/parts"
import { FlowPage, TintField } from "./parts"

export const title = "Add glucose reading"

// Figma 915:6858: Add glucose by hand. Value 96 mg/dL, Timing Fasting, Source
// Meter, a Good to know note and Save reading.

export default function AddGlucoseReading() {
  return (
    <FlowPage title="Add glucose" lead="Add a reading by hand.">
      <TintField label="Value" defaultValue="96 mg/dL" inputMode="decimal" />
      <TintField label="Timing" defaultValue="Fasting" />
      <TintField label="Source" defaultValue="Meter" />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Save reading</PredictButton>
    </FlowPage>
  )
}
