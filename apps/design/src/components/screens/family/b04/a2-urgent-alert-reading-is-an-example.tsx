import { PredictButton } from "@workspace/ui/predict/app"

import { FamilyCard, FamilyCardText, FamilyCardTitle, FamilyScreen, FamilyTopBar } from "../b01/parts"
import { FactCard, HelpRequestHeader } from "./parts"

export const title = "A2 Urgent alert (reading is an example)"

// Figma 1248:57008: "Meera asked for help" with the blood pressure she shares
// (132/86 mmHg), Call Meera, call her doctor, and what to do if she does not
// answer: call 112.
export default function UrgentAlertReading() {
  return (
    <FamilyScreen>
      <FamilyTopBar />
      <FamilyCard className="top-[149px] gap-3">
        <HelpRequestHeader />
        <FactCard title="132/86 mmHg">Blood pressure Meera shared. Taken 25 Nov, 7:10 am.</FactCard>
        <PredictButton block>Call Meera</PredictButton>
        <PredictButton variant="accent" block className="text-[15px] leading-5">
          Call Dr. Nair, Meera’s doctor
        </PredictButton>
      </FamilyCard>
      <FamilyCard className="top-[493px] gap-3">
        <FamilyCardTitle>If Meera does not answer</FamilyCardTitle>
        <FamilyCardText>If this is an emergency, call 112.</FamilyCardText>
        <PredictButton variant="accent" block className="text-[15px] leading-5">
          Call 112
        </PredictButton>
        <FamilyCardText className="text-center">
          This is not your record. Meera shares this reading with you.
        </FamilyCardText>
      </FamilyCard>
    </FamilyScreen>
  )
}
