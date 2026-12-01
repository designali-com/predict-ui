import { MoonIcon } from "lucide-react"
import { PredictButton } from "@workspace/ui/predict/app"

import { StatePage } from "./parts"

export const title = "State: no value"

// Figma 915:7236: a metric with no value yet: one more night of data is needed, with "Sync now".
export default function StateNoValue() {
  return (
    <StatePage icon={<MoonIcon />} title="No value yet" text="We need one more night of data.">
      <PredictButton block>Sync now</PredictButton>
    </StatePage>
  )
}
