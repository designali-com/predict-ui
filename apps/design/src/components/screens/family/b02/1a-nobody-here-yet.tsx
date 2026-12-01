import { UserRound } from "lucide-react"

import { ButtonStack, ConfirmationHero, ConfirmationText, PredictButton } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { FamilyPage } from "./parts"

export const title = "1a Nobody here yet"

// Figma 976:7410: Family with no one in it yet, a lavender person disc and "Invite someone".
export default function NobodyHereYet() {
  return (
    <Screen>
      <FamilyPage top={223}>
        <ConfirmationHero icon={<UserRound strokeWidth={2.5} />} title="No one here yet">
          <ConfirmationText className="w-[310px] leading-[1.3]">
            Invite someone. They choose what you can see, and can stop any time.
          </ConfirmationText>
        </ConfirmationHero>
        <ButtonStack>
          <PredictButton block>Invite someone</PredictButton>
        </ButtonStack>
      </FamilyPage>
    </Screen>
  )
}
