import { ConfirmationText } from "@workspace/ui/predict/app/confirmation"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { CarePage, CenterColumn, TrashHero } from "./parts"

export const title = "Delete: what is kept"

// Figma 1282:63583: "What is erased and kept" under the trash disc. What goes
// after 30 days, what the clinic keeps, and Back.
export default function DeleteWhatIsKept() {
  return (
    <CarePage>
      <CenterColumn top={196}>
        <TrashHero title={<span className="mx-auto block max-w-[224px]">What is erased and kept</span>}>
          <ConfirmationText size="sm" className="w-[286px]">
            Erased after 30 days: readings, reports and their files, photos, logs, chats, family sharing,
            blood-test orders.
          </ConfirmationText>
          <ConfirmationText size="sm" className="w-[286px] leading-[1.25] text-foreground">
            Kept by your clinic, no longer linked to a Predict account: its record of you and your contact
            details (name, date of birth, phone, email, addresses), appointments and messages there. The record
            of your consents is kept too. Your clinic may still contact you.
          </ConfirmationText>
        </TrashHero>
        <PredictButton variant="accent" className="w-[290px] text-base">
          Back
        </PredictButton>
      </CenterColumn>
    </CarePage>
  )
}
