import { ShieldIcon } from "lucide-react"
import { PredictButton } from "@workspace/ui/predict/app"

import { SecondaryAction, StatePage } from "./parts"

export const title = "State: sources conflict"

// Figma 915:7270: two sources disagree (watch 58 bpm, scale 61) and the watch was used: see both, or dismiss.
export default function StateSourcesConflict() {
  return (
    <StatePage
      icon={<ShieldIcon />}
      title="Sources disagree"
      text="Watch says 58 bpm, scale says 61. We used the watch."
    >
      <PredictButton block>See both</PredictButton>
      <SecondaryAction>Dismiss</SecondaryAction>
    </StatePage>
  )
}
