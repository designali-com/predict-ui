import { Lock } from "lucide-react"

import { ButtonStack, ConfirmationHero, ConfirmationText, PredictButton } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { FamilyPage, cardButtonText } from "./parts"

export const title = "4a Declined (Meera’s phone)"

// Figma 976:7858: on Meera's phone after she declines, a lock disc, "You did not join", Done and Join instead.
export default function DeclinedMeerasPhone() {
  return (
    <Screen>
      <FamilyPage top={223}>
        <ConfirmationHero icon={<Lock strokeWidth={2.5} />} title="You did not join">
          <ConfirmationText className="w-[232px] leading-[1.3]">
            Rohan is not told. Rohan sees an invite that closed.
          </ConfirmationText>
        </ConfirmationHero>
        <ButtonStack className="gap-4">
          <PredictButton block>Done</PredictButton>
          <PredictButton variant="accent" block className={cardButtonText}>
            Join instead
          </PredictButton>
        </ButtonStack>
      </FamilyPage>
    </Screen>
  )
}
