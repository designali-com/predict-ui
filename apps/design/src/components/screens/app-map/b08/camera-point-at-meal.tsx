import { Camera } from "lucide-react"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { CapturePage } from "./parts"

export const title = "Camera: point at meal"

// Figma 915:1094: Quick log by camera. The lavender camera icon, "Point at
// your meal", "We will estimate it." and the Take photo action.

export default function CameraPointAtMeal() {
  return (
    <CapturePage icon={<Camera />} title="Point at your meal" text="We will estimate it.">
      <PredictButton block>Take photo</PredictButton>
    </CapturePage>
  )
}
