import { Mic } from "lucide-react"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { CapturePage } from "./parts"

export const title = "Coach mark: Hold to talk"

// Figma 915:1076: the first-time coach mark for voice logging. The lavender
// mic, "Hold to talk", "Press and hold, then speak." and Got it. The frame is
// drawn at 40% opacity in the map.

export default function CoachMarkHoldToTalk() {
  return (
    <CapturePage className="opacity-40" icon={<Mic />} title="Hold to talk" text="Press and hold, then speak.">
      <PredictButton block>Got it</PredictButton>
    </CapturePage>
  )
}
