import { UtensilsIcon } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app"

import { CentredState, SoftAction, WhitePage } from "./parts"

export const title = "Quick log / First run"

// Figma 903:5832: Quick log on first run. A fork and knife in a lavender disc,
// "Log your first meal", try saying what you ate, then Start and Later.
export default function QuickLogFirstRun() {
  return (
    <WhitePage back={false}>
      <CentredState
        icon={<UtensilsIcon strokeWidth={1.5} />}
        title="Log your first meal"
        text="Try saying what you ate."
      />
      <PredictButton block>Start</PredictButton>
      <SoftAction>Later</SoftAction>
    </WhitePage>
  )
}
