import { PredictButton } from "@workspace/ui/predict/app"

import { APP_ASSETS } from "../../assets"
import { FamilyConfirmation, FamilyScreen, FamilyTopBar } from "./parts"

export const title = "4 Invite received (Meera’s phone)"

// Figma 976:5442: the invite on Meera's phone. Rohan's photo in the disc, who
// he is, the scam warning, Choose what to share and Not now.
export default function InviteReceived() {
  return (
    <FamilyScreen>
      <FamilyTopBar owner="meera" />
      <FamilyConfirmation
        icon={<img src={APP_ASSETS.avatarRohan} alt="" className="size-full rounded-full object-cover" draggable={false} />}
        title="Rohan invited you"
        text="Your son, +91 98765 43210. You pick what Rohan can see. Nothing is on yet. Predict never calls or messages you to ask for a code or money."
      >
        <PredictButton block>Choose what to share</PredictButton>
        <PredictButton variant="accent" block className="text-[15px] leading-5">
          Not now
        </PredictButton>
      </FamilyConfirmation>
    </FamilyScreen>
  )
}
