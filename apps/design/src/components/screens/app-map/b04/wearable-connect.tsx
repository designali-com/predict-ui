import { Watch } from "lucide-react"
import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow, MeasureList } from "../b01/parts"
import { FlowPage } from "./parts"

export const title = "Wearable (connect)"

// Figma 915:3698: first run, wearable (optional): Apple Watch or Garmin, a Good
// to know note and Skip.

export default function WearableConnect() {
  return (
    <FlowPage title="Wearable" lead="Optional.">
      <MeasureList
        rows={[
          { icon: <Watch />, title: "Apple Watch" },
          { icon: <Watch />, title: "Garmin" },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Skip</PredictButton>
    </FlowPage>
  )
}
