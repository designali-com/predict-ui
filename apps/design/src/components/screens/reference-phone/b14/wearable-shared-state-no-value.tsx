import { MoonIcon } from "lucide-react"
import { PredictButton } from "@workspace/ui/predict/app"

import { StatePage } from "./parts"

export const title = "Wearable: Shared / State: no value"

// Figma 903:8887: no value yet, one more night of data needed, "Sync now".
export default function WearableSharedStateNoValue() {
  return (
    <StatePage icon={<MoonIcon />} title="No value yet" text="We need one more night of data.">
      <PredictButton block>Sync now</PredictButton>
    </StatePage>
  )
}
