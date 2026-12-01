import { Check } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app"

import { FamilyConfirmation, FamilyScreen, FamilyTopBar } from "./parts"

export const title = "3 Invite sent"

// Figma 976:5384: the invite is on its way. A check in the lavender disc, the
// link's 30 days, Back to Family and Cancel invite.
export default function InviteSent() {
  return (
    <FamilyScreen>
      <FamilyTopBar />
      <FamilyConfirmation
        icon={<Check strokeWidth={2} />}
        title="Invite sent"
        text="Meera gets a link at +91 90000 00000, open for 30 days. Nothing is shared until Meera chooses."
      >
        <PredictButton block>Back to Family</PredictButton>
        <PredictButton variant="accent" block className="text-[15px] leading-5">
          Cancel invite
        </PredictButton>
      </FamilyConfirmation>
    </FamilyScreen>
  )
}
