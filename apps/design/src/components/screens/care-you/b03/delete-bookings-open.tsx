import { ConfirmationText } from "@workspace/ui/predict/app/confirmation"
import { ButtonStack, PredictButton } from "@workspace/ui/predict/app/predict-button"

import { CarePage, CenterColumn, TrashHero } from "./parts"

export const title = "Delete: bookings open"

// Figma 1282:64540: "Delete your account?" with two bookings still open. What
// is cancelled and refunded, then Delete and cancel both, or Keep my account.
export default function DeleteBookingsOpen() {
  return (
    <CarePage>
      <CenterColumn top={242}>
        <TrashHero title="Delete your account?">
          <ConfirmationText size="sm">
            This also cancels 2 bookings: blood collection on Thu, 26 Nov and your visit on Thu, 3 Dec.
            <br />
            No refunds for the visit: one the clinic cancels is moved, and an unused paid visit is lost when your
            account is deleted. For the blood collection, your clinic issues any refund.
          </ConfirmationText>
        </TrashHero>
        <ButtonStack>
          <PredictButton variant="destructive" glass={false} block>
            Delete and cancel both
          </PredictButton>
          <PredictButton variant="accent" block className="text-base">
            Keep my account
          </PredictButton>
        </ButtonStack>
      </CenterColumn>
    </CarePage>
  )
}
