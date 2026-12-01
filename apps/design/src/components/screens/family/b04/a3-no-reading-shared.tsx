import { PredictButton } from "@workspace/ui/predict/app"

import { FamilyCard, FamilyCardText, FamilyCardTitle, FamilyScreen, FamilyTopBar } from "../b01/parts"
import { FactCard, HelpRequestHeader } from "./parts"

export const title = "A3 No reading shared"

// Figma 1248:57119: "Meera asked for help" when she shares no readings: no
// reading to show, Call Meera, and call 112 if she does not answer.
export default function NoReadingShared() {
  return (
    <FamilyScreen>
      <FamilyTopBar />
      <FamilyCard className="top-[149px] gap-3">
        <HelpRequestHeader />
        <FactCard title="No reading to show">Meera does not share readings with you.</FactCard>
        <PredictButton block>Call Meera</PredictButton>
      </FamilyCard>
      <FamilyCard className="top-[418px] gap-3">
        <FamilyCardTitle>If Meera does not answer</FamilyCardTitle>
        <FamilyCardText>If this is an emergency, call 112.</FamilyCardText>
        <PredictButton variant="outline" block className="bg-lavender text-[15px] leading-5">
          Call 112
        </PredictButton>
      </FamilyCard>
    </FamilyScreen>
  )
}
