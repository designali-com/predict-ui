import { ConfirmationText } from "@workspace/ui/predict/app/confirmation"
import { ButtonStack, PredictButton } from "@workspace/ui/predict/app/predict-button"

import { CarePage, CenterColumn, ClockHero } from "./parts"

export const title = "9 Set to delete"

// Figma 1282:64184: signed out after asking to delete. "Your account deletes
// on 25 Dec" under the clock disc, with Sign in and Done.
export default function SetToDelete() {
  return (
    <CarePage chrome={false}>
      <CenterColumn top={233} gap={14}>
        <ClockHero title="Your account deletes on 25 Dec" titleWidth={266}>
          <ConfirmationText className="w-[320px]">
            You are signed out on every device. Sharing and syncing have stopped. Sign in before 25 Dec to keep
            your account. Sharing and syncing then resume as they were.
          </ConfirmationText>
        </ClockHero>
        <ButtonStack className="gap-3.5">
          <PredictButton block>Sign in</PredictButton>
          <PredictButton variant="accent" block className="text-base">
            Done
          </PredictButton>
        </ButtonStack>
      </CenterColumn>
    </CarePage>
  )
}
