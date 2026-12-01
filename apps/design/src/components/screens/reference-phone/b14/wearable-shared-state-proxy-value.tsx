import { GaugeIcon } from "lucide-react"
import { PredictButton } from "@workspace/ui/predict/app"

import { StatePage } from "./parts"

export const title = "Wearable: Shared / State: proxy value"

// Figma 903:8911: the value is estimated from other readings, "Why?".
export default function WearableSharedStateProxyValue() {
  return (
    <StatePage icon={<GaugeIcon />} title="Estimated value" text="This is estimated from your other readings.">
      <PredictButton block>Why?</PredictButton>
    </StatePage>
  )
}
