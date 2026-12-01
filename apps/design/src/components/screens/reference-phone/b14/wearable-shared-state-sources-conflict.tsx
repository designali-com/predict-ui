import { ShieldIcon } from "lucide-react"
import { PredictButton } from "@workspace/ui/predict/app"

import { SecondaryAction, StatePage } from "./parts"

export const title = "Wearable: Shared / State: sources conflict"

// Figma 903:8874: the watch and the scale disagree on heart rate; the watch was used. "See both" or "Dismiss".
export default function WearableSharedStateSourcesConflict() {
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
