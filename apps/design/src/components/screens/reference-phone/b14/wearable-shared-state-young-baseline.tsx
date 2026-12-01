import { SparkleIcon } from "lucide-react"
import { PredictButton } from "@workspace/ui/predict/app"

import { StatePage } from "./parts"

export const title = "Wearable: Shared / State: young baseline"

// Figma 903:8899: still learning, only 6 nights so far and ranges will tighten, "Got it".
export default function WearableSharedStateYoungBaseline() {
  return (
    <StatePage icon={<SparkleIcon />} title="Still learning" text="Only 6 nights so far. Ranges will tighten.">
      <PredictButton block>Got it</PredictButton>
    </StatePage>
  )
}
