import { Lock } from "lucide-react"

import { ButtonStack, ConfirmationHero, ConfirmationText, PredictButton } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { FamilyPage, cardButtonText } from "./parts"

export const title = "4b Wrong number"

// Figma 976:7916: the invite was opened on a different number, a lock disc, Done and Sign in with another number.
export default function WrongNumber() {
  return (
    <Screen>
      <FamilyPage top={223}>
        <ConfirmationHero
          icon={<Lock strokeWidth={2.5} />}
          title={<span className="mx-auto block w-[260px]">This invite is for another number</span>}
        >
          <ConfirmationText className="w-[218px] leading-[1.3]">
            Ask Rohan to send one to the number you sign in with.
          </ConfirmationText>
        </ConfirmationHero>
        <ButtonStack className="gap-4">
          <PredictButton block>Done</PredictButton>
          <PredictButton variant="accent" block className={cardButtonText}>
            Sign in with another number
          </PredictButton>
        </ButtonStack>
      </FamilyPage>
    </Screen>
  )
}
