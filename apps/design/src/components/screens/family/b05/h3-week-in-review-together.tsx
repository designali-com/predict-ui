import { PredictButton } from "@workspace/ui/predict/app"

import { FamilyCard, FamilyCardText, FamilyCardTitle, FamilyScreen, FamilyTopBar } from "../b01/parts"
import { FactCard } from "./parts"

export const title = "H3 Week in review, together"

// Figma 1255:57706: the week Rohan and Meera had together. Hellos, walks on
// the same day and the family ring, then Thank Meera or Turn it off.
export default function WeekInReviewTogether() {
  return (
    <FamilyScreen>
      <FamilyTopBar />
      <FamilyCard className="top-[149px] gap-3">
        <FamilyCardTitle>This week together</FamilyCardTitle>
        <FamilyCardText>You and Meera, to Sunday 29 Nov.</FamilyCardText>
        <div role="list" className="flex flex-col gap-3">
          <FactCard title="4 hellos">Both ways.</FactCard>
          <FactCard title="2 walks on the same day">Tuesday and Saturday.</FactCard>
          <FactCard title="Family ring, 75% of the way">You, Meera and Suresh.</FactCard>
        </div>
        <PredictButton block>Thank Meera</PredictButton>
        <PredictButton variant="accent" block className="text-[15px] leading-5">
          Turn it off
        </PredictButton>
      </FamilyCard>
    </FamilyScreen>
  )
}
