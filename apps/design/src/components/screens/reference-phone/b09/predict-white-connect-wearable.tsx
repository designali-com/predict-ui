import { Watch } from "lucide-react"
import { PredictButton } from "@workspace/ui/predict/app"

import { GoodToKnow, MeasureList, WhitePage } from "./parts"

export const title = "Predict White / Connect wearable"

// Figma 903:6012: connect a wearable (optional): Apple Watch, Garmin and
// Fitbit in a lavender card, "Good to know" and Skip.
export default function PredictWhiteConnectWearable() {
  return (
    <WhitePage title="Connect a wearable" lead="Optional.">
      <MeasureList
        rows={[
          { icon: <Watch />, title: "Apple Watch" },
          { icon: <Watch />, title: "Garmin" },
          { icon: <Watch />, title: "Fitbit" },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      <PredictButton block>Skip</PredictButton>
    </WhitePage>
  )
}
