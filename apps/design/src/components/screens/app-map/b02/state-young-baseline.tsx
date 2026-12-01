import { SparkleIcon } from "lucide-react"
import { PredictButton } from "@workspace/ui/predict/app"

import { StatePage } from "./parts"

export const title = "State: young baseline"

// Figma 915:7252: a young baseline: only 6 nights so far, so the ranges will tighten.
export default function StateYoungBaseline() {
  return (
    <StatePage icon={<SparkleIcon />} title="Still learning" text="Only 6 nights so far. Ranges will tighten.">
      <PredictButton block>Got it</PredictButton>
    </StatePage>
  )
}
