import { GaugeIcon } from "lucide-react"
import { PredictButton } from "@workspace/ui/predict/app"

import { StatePage } from "./parts"

export const title = "State: proxy value"

// Figma 915:7347: a proxy value: estimated from your other readings, with "Why?".
export default function StateProxyValue() {
  return (
    <StatePage icon={<GaugeIcon />} title="Estimated value" text="This is estimated from your other readings.">
      <PredictButton block>Why?</PredictButton>
    </StatePage>
  )
}
