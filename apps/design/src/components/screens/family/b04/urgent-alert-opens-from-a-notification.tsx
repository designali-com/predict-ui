import { PredictButton, StatusBar } from "@workspace/ui/predict/app"

import { FAMILY_ASSETS, FamilyScreen, FamilyTopBar } from "../b01/parts"
import { CentredConfirmation, DiscPhoto } from "./parts"

export const title = "Urgent alert · opens from a notification"

// Figma 977:3345: opened from a notification. Meera's photo, "Meera needs you",
// open Predict to see why, then Open and Dismiss.
export default function UrgentAlertNotification() {
  return (
    <FamilyScreen>
      <StatusBar />
      <FamilyTopBar />
      <CentredConfirmation
        top={262}
        icon={<DiscPhoto src={FAMILY_ASSETS.meeraLarge} alt="Meera" />}
        title="Meera needs you"
        text="Open Predict to see why."
      >
        <PredictButton block>Open</PredictButton>
        <PredictButton variant="accent" block className="text-[15px] leading-5">
          Dismiss
        </PredictButton>
      </CentredConfirmation>
    </FamilyScreen>
  )
}
