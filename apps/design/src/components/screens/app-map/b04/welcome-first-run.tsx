import { Heart } from "lucide-react"
import { PredictButton } from "@workspace/ui/predict/app"

import { StatePage } from "../b02/parts"

export const title = "Welcome (first run)"

// Figma 915:3590: the first-run welcome: a heart in a lavender circle,
// "Welcome, start in two minutes", and Begin.

export default function WelcomeFirstRun() {
  return (
    <StatePage icon={<Heart />} title="Welcome" text="Start in two minutes.">
      <PredictButton block>Begin</PredictButton>
    </StatePage>
  )
}
