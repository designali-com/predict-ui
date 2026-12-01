import { FlowPage, GoodToKnow, PLACEHOLDER_NOTE, PredictButton, TintField } from "./parts"

export const title = "Quick log / Vitals"

// Figma 903:5425: quick log of vitals. "Log vitals": blood pressure
// 120 / 80, pulse 64 bpm, temperature 36.8 C, Good to know and Save.
export default function QuickLogVitals() {
  return (
    <FlowPage title="Log vitals" lead="Add a reading.">
      <TintField label="Blood pressure" defaultValue="120 / 80" />
      <TintField label="Pulse" defaultValue="64 bpm" />
      <TintField label="Temperature" defaultValue="36.8 C" />
      <GoodToKnow>{PLACEHOLDER_NOTE}</GoodToKnow>
      <PredictButton block>Save</PredictButton>
    </FlowPage>
  )
}
