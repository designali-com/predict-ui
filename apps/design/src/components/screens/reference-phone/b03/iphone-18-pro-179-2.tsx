import { DropletIcon } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { SecondaryAction, StateBody, TwinPage } from "./parts"

export const title = "iPhone 18 Pro - 179"

// Figma 903:3113: the retest prompt on Twin: the last blood test was 6 months
// ago, book a test or be reminded.
export default function IPhone18Pro179() {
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
