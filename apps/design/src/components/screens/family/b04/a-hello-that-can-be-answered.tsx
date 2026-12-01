import { PredictButton } from "@workspace/ui/predict/app"

import { APP_ASSETS } from "../../assets"
import { FamilyScreen, FamilyTopBar } from "../b01/parts"
import { CentredConfirmation, DiscPhoto } from "./parts"

export const title = "A hello that can be answered"

// Figma 1009:7922: on Meera's phone, Rohan's photo and "Rohan says hello"
// at 7:42 pm, with Say hello back and Send a voice note.
export default function HelloArrives() {
  return (
    <FamilyScreen>
      <FamilyTopBar owner="meera" />
      <CentredConfirmation
        icon={<DiscPhoto src={APP_ASSETS.avatarRohan} alt="Rohan" />}
        title="Rohan says hello"
        text="Today, 7:42 pm"
      >
        <PredictButton block>Say hello back</PredictButton>
        <PredictButton variant="accent" block className="text-[15px] leading-5">
          Send a voice note
        </PredictButton>
      </CentredConfirmation>
    </FamilyScreen>
  )
}
