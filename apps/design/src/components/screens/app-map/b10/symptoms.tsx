import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow } from "../b01/parts"
import { FlowPage, SwitchList } from "../b04/parts"

export const title = "Symptoms"

// Figma 915:1348: Quick log, "Any symptoms?": switches for headache, nausea
// (on), tiredness (on) and cramps, a "Good to know" card and Save.

export default function Symptoms() {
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
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Save</PredictButton>
    </FlowPage>
  )
}
