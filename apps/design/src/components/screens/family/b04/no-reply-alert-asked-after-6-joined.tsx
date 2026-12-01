import { PredictButton } from "@workspace/ui/predict/app"

import { APP_ASSETS } from "../../assets"
import { FamilyScreen, FamilyTopBar } from "../b01/parts"
import { CentredConfirmation, DiscPhoto } from "./parts"

export const title = "No reply alert · asked after 6 Joined"

// Figma 977:3688: on Meera's phone, asked once after joining. Rohan's photo,
// "Tell Rohan if you go quiet?" after 3 days without a mood reply. Yes, tell
// Rohan or Not now.
export default function NoReplyAlert() {
  return (
    <FamilyScreen>
      <FamilyTopBar owner="meera" strip="Rohan sees 2 things" />
      <CentredConfirmation
        icon={<DiscPhoto src={APP_ASSETS.avatarRohan} alt="Rohan" />}
        title="Tell Rohan if you go quiet?"
        text="If you do not answer the daily mood question for 3 days, we tell Rohan that you have not replied. Nothing else."
      >
        <PredictButton variant="accent" block className="text-[15px] leading-5">
          Yes, tell Rohan
        </PredictButton>
        <PredictButton variant="accent" block className="text-[15px] leading-5">
          Not now
        </PredictButton>
      </CentredConfirmation>
    </FamilyScreen>
  )
}
