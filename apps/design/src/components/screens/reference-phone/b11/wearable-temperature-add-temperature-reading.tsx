import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow, WhiteField, WhitePage } from "./parts"

export const title = "Wearable: Temperature / Add temperature reading"

// Figma 903:7436: Add temperature by hand. Value 36.8 C, Where Mouth, Time
// Now, a Good to know note and Save reading.
export default function AddTemperatureReading() {
  return (
    <WhitePage title="Add temperature" lead="Add a reading by hand.">
      <WhiteField label="Value" defaultValue="36.8 C" inputMode="decimal" />
      <WhiteField label="Where" defaultValue="Mouth" />
      <WhiteField label="Time" defaultValue="Now" />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Save reading</PredictButton>
    </WhitePage>
  )
}
