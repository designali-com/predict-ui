import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { BookingsCard, CarePage, RisingSheet } from "./parts"

export const title = "Cancel a booking"

// Figma 1282:63382: the Cancel this visit? sheet over My bookings, no refunds but a cancelled visit can be moved, with Move to another time.
export default function CancelABooking() {
  return (
    <CarePage>
      <BookingsCard />
      <RisingSheet top={554} title="Cancel this visit?">
        <p className="w-full text-[15px] leading-[1.25] text-foreground">
          No refunds. A cancelled visit can be moved to another time. A visit the clinic cancels is moved too. An
          unused paid visit is lost when your account is deleted.
        </p>
        <PredictButton block>Move to another time</PredictButton>
        <PredictButton block variant="accent">
          Cancel, move it later
        </PredictButton>
      </RisingSheet>
    </CarePage>
  )
}
