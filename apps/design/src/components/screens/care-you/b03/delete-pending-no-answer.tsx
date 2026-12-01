import { ConfirmationText } from "@workspace/ui/predict/app/confirmation"
import { ButtonStack, PredictButton } from "@workspace/ui/predict/app/predict-button"

import { CarePage, CenterColumn, ClockHero } from "./parts"

export const title = "Delete: pending, no answer"

// Figma 955:2038: the delete request got no answer. "Your account deletion may
// have finished", with Sign in and Remove data from this phone.
export default function DeletePendingNoAnswer() {
  return (
    <CarePage chrome={false}>
      <CenterColumn top={210} gap={14}>
        <ClockHero title="Your account deletion may have finished">
          <ConfirmationText>
            Predict did not get an answer after you asked to delete your account. Sign in to check: if the
            account is still there, everything on this phone stays as it was. Or remove Predict&apos;s data from
            this phone.
          </ConfirmationText>
        </ClockHero>
        <ButtonStack className="gap-3.5">
          <PredictButton block>Sign in</PredictButton>
          <PredictButton variant="accent" block className="text-base">
            Remove data from this phone
          </PredictButton>
        </ButtonStack>
      </CenterColumn>
    </CarePage>
  )
}
