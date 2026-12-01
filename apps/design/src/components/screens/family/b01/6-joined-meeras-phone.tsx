import { User } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app"

import { FamilyConfirmation, FamilyScreen, FamilyTopBar } from "./parts"

export const title = "6 Joined (Meera’s phone)"

// Figma 976:5649: Meera has joined. Rohan sees 2 things: mood and activity.
// Done and See what Rohan sees, over the plain dock.
export default function Joined() {
  return (
    <FamilyScreen dock="plain">
      <FamilyTopBar owner="meera" strip="Rohan sees 2 things" />
      <FamilyConfirmation
        icon={<User strokeWidth={2} />}
        title="You joined"
        text="Rohan can see your mood and activity. Nothing else."
      >
        <PredictButton block>Done</PredictButton>
        <PredictButton variant="accent" block className="text-[15px] leading-5">
          See what Rohan sees
        </PredictButton>
      </FamilyConfirmation>
    </FamilyScreen>
  )
}
