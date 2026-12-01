import { DropletIcon } from "lucide-react"
import { PredictButton } from "@workspace/ui/predict/app"

import { SecondaryAction, StateBody, TwinPage } from "./parts"

export const title = "Time for a retest prompt"

// Figma 915:11197: the retest prompt on Twin: the last blood test was 6 months ago, book a test or be reminded.
export default function TimeForARetestPrompt() {
  return (
    <TwinPage>
      <StateBody
        icon={<DropletIcon className="fill-current" />}
        title="Time for a retest"
        text="Your last blood test was 6 months ago."
        className="absolute top-[132px] left-0 items-center"
        actionsClassName="w-[278px]"
      >
        <PredictButton block>Book a test</PredictButton>
        <SecondaryAction>Remind me</SecondaryAction>
      </StateBody>
    </TwinPage>
  )
}
