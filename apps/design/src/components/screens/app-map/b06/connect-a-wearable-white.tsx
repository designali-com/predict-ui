import { WatchIcon } from "lucide-react"
import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow, MeasureList, MeasuresPage } from "../b01/parts"

export const title = "Connect a wearable (white)"

// Figma 915:5192: Connect a wearable, optional: Apple Watch, Garmin or Fitbit,
// a note, and "Skip".
export default function ConnectAWearableWhite() {
  const watch = <WatchIcon strokeWidth={1.5} />
  return (
    <MeasuresPage title="Connect a wearable" lead="Optional.">
      <MeasureList
        rows={[
          { icon: watch, title: "Apple Watch" },
          { icon: watch, title: "Garmin" },
          { icon: watch, title: "Fitbit" },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Skip</PredictButton>
    </MeasuresPage>
  )
}
