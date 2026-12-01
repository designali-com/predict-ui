import { ChangeCard, PredictButton } from "@workspace/ui/predict/app"

import { FamilyCard, FamilyCardText, FamilyCardTitle, FamilyScreen, FamilyTopBar } from "../b01/parts"

export const title = "A relative’s report"

// Figma 1243:55037: a blood report added for Meera. It is not part of
// Rohan's record: Send to Meera or Delete my copy, and what happens to it.
export default function RelativesReport() {
  return (
    <FamilyScreen>
      <FamilyTopBar />
      <FamilyCard className="top-[139px] gap-3">
        <FamilyCardTitle>Meera’s report</FamilyCardTitle>
        <FamilyCardText>Someone else’s report. Not part of your record.</FamilyCardText>
        <div role="list" aria-label="Report">
          <ChangeCard title="Blood report">Added 24 Nov. Not sent yet.</ChangeCard>
        </div>
        <PredictButton block>Send to Meera</PredictButton>
        <PredictButton variant="accent" block className="text-[15px] leading-5">
          Delete my copy
        </PredictButton>
        <FamilyCardText className="text-center">
          It stays in your account until Meera answers. If Meera declines, it is deleted. Its results are not counted
          as yours.
        </FamilyCardText>
      </FamilyCard>
    </FamilyScreen>
  )
}
