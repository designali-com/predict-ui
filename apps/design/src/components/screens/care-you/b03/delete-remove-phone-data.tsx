import { ConfirmationText } from "@workspace/ui/predict/app/confirmation"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { CarePage, CenterColumn, ClockHero, GlassSheet } from "./parts"

export const title = "Delete: remove phone data"

// Figma 1282:64435: "Your account deletion may have finished" with the
// "Remove data from this phone?" sheet risen over it: what is removed, then
// Remove data and Keep it.
export default function DeleteRemovePhoneData() {
  return (
    <CarePage>
      <CenterColumn top={210}>
        <ClockHero title="Your account deletion may have finished" titleWidth={300}>
          <ConfirmationText className="w-[280px]">
            Predict did not get an answer after you asked to delete your account.
          </ConfirmationText>
        </ClockHero>
      </CenterColumn>

      <GlassSheet top={545} aria-label="Remove data from this phone?" className="gap-[15px]">
        <h2 className="w-full text-[21px] leading-[1.25] font-normal text-foreground">
          Remove data from this phone?
        </h2>
        <p className="w-full text-[15px] leading-[1.25] text-foreground">
          This removes your sign-in and everything Predict keeps on this phone, including cached readings,
          photos and voice notes. Entries that have not reached your record yet are lost. It does not delete
          your account.
        </p>
        <PredictButton block>Remove data</PredictButton>
        <PredictButton variant="accent" block className="text-base">
          Keep it
        </PredictButton>
      </GlassSheet>
    </CarePage>
  )
}
