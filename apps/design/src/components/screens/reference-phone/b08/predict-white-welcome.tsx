import { HeartIcon } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app"

import { CentredState, WhitePage } from "./parts"

export const title = "Predict White / Welcome"

// Figma 903:5849: the first screen of Predict White. A heart in a 120px
// lavender disc, "Welcome to Predict", "Your health, in plain white." and Continue.
export default function PredictWhiteWelcome() {
  return (
    <WhitePage back={false}>
      <CentredState
        icon={<HeartIcon strokeWidth={1.5} />}
        title="Welcome to Predict"
        text="Your health, in plain white."
      />
      <PredictButton block>Continue</PredictButton>
    </WhitePage>
  )
}
