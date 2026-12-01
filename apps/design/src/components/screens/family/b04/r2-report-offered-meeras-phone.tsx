import { PredictButton } from "@workspace/ui/predict/app"

import { FamilyCard, FamilyCardText, FamilyCardTitle, FamilyScreen, FamilyTopBar } from "../b01/parts"

export const title = "R2 Report offered (Meera’s phone)"

// Figma 992:1826: on Meera's phone, "A report for you" that Rohan added on
// 24 Nov. She sees it after accepting; declining deletes it.
export default function ReportOffered() {
  return (
    <FamilyScreen>
      <FamilyTopBar owner="meera" />
      <FamilyCard className="top-[144px] gap-3">
        <FamilyCardTitle>A report for you</FamilyCardTitle>
        <FamilyCardText>Rohan added it on 24 Nov. You see it after you accept. Declining deletes it.</FamilyCardText>
        <PredictButton block>Accept</PredictButton>
        <PredictButton variant="accent" block className="text-[15px] leading-5">
          Decline
        </PredictButton>
      </FamilyCard>
    </FamilyScreen>
  )
}
