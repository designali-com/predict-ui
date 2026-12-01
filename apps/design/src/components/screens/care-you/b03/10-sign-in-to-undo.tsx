import { ConfirmationText, DangerLink } from "@workspace/ui/predict/app/confirmation"
import { ButtonStack, PredictButton } from "@workspace/ui/predict/app/predict-button"

import { CarePage, CenterColumn, ClockHero } from "./parts"

export const title = "10 Sign in to undo"

// Figma 955:1722: signed back in during the 30 days. "Your account deletes on
// 25 Dec" with Keep my account, Let it delete and Delete now instead.
export default function SignInToUndo() {
  return (
    <CarePage chrome={false}>
      <CenterColumn top={170} gap={14}>
        <ClockHero title="Your account deletes on 25 Dec">
          <ConfirmationText className="w-[320px]">
            Keep your account and family sharing and device sync resume as they were.
          </ConfirmationText>
          <ConfirmationText size="xs" className="w-[310px]">
            Let it delete and nothing changes today. You can sign in again before 25 Dec.
          </ConfirmationText>
        </ClockHero>
        <ButtonStack className="gap-3.5">
          <PredictButton block>Keep my account</PredictButton>
          <PredictButton variant="accent" block className="text-base">
            Let it delete
          </PredictButton>
        </ButtonStack>
        <DangerLink>Delete now instead</DangerLink>
      </CenterColumn>
    </CarePage>
  )
}
