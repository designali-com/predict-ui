import { CameraIcon } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app"

import { CentredState, WhitePage } from "./parts"

export const title = "Quick log / Camera"

// Figma 903:5247: Quick log by camera: the camera in a lavender disc, "Point
// at your meal", "We will estimate it." and Take photo.
export default function QuickLogCamera() {
  return (
    <WhitePage back={false}>
      <CentredState icon={<CameraIcon strokeWidth={1.25} />} title="Point at your meal" text="We will estimate it." />
      <PredictButton block>Take photo</PredictButton>
    </WhitePage>
  )
}
