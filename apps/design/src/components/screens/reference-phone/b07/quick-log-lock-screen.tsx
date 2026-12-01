import { Lock } from "lucide-react"

import { CentredState, PredictButton, WhitePage } from "./parts"

export const title = "Quick log / Lock screen"

// Figma 903:5490: quick log from the lock screen. The lavender lock, "Log from
// lock screen", "Add a widget to log in one tap." and Add widget.
export default function QuickLogLockScreen() {
  return (
    <WhitePage back={false}>
      <CentredState
        icon={<Lock strokeWidth={1.5} />}
        title="Log from lock screen"
        text="Add a widget to log in one tap."
      />
      <PredictButton block>Add widget</PredictButton>
    </WhitePage>
  )
}
