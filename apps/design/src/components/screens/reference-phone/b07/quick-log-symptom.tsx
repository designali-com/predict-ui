import { FlowPage, GoodToKnow, PLACEHOLDER_NOTE, PredictButton, SwitchList } from "./parts"

export const title = "Quick log / Symptom"

// Figma 903:5451: quick log of symptoms. "Any symptoms?": a lavender card of
// switches (Headache off, Nausea on, Tiredness on, Cramps off), Good to know and Save.
export default function QuickLogSymptom() {
  return (
    <FlowPage title="Any symptoms?" lead="Switch on what applies.">
      <SwitchList
        rows={[
          { label: "Headache" },
          { label: "Nausea", on: true },
          { label: "Tiredness", on: true },
          { label: "Cramps" },
        ]}
      />
      <GoodToKnow>{PLACEHOLDER_NOTE}</GoodToKnow>
      <PredictButton block>Save</PredictButton>
    </FlowPage>
  )
}
