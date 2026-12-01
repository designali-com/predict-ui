import { GoodToKnow, PageAction, WhiteField, WhitePage } from "./parts"

export const title = "Wearable: Glucose / Add glucose reading"

// Figma 903:8300: Add glucose by hand. Value 96 mg/dL, timing Fasting, source
// Meter, a Good to know note and "Save reading".
export default function WearableGlucoseAddGlucoseReading() {
  return (
    <WhitePage title="Add glucose" lead="Add a reading by hand.">
      <WhiteField label="Value" defaultValue="96 mg/dL" inputMode="decimal" />
      <WhiteField label="Timing" defaultValue="Fasting" />
      <WhiteField label="Source" defaultValue="Meter" />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PageAction>Save reading</PageAction>
    </WhitePage>
  )
}
