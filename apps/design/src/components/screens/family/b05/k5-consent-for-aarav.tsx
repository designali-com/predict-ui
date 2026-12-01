import { PredictButton, ShareSwitch } from "@workspace/ui/predict/app"

import { FamilyCard, FamilyCardText, FamilyCardTitle, FamilyScreen, FamilyTopBar } from "../b01/parts"
import { FactCard } from "./parts"

export const title = "K5 Consent for Aarav"

// Figma 1248:57541: the guardian agrees for Aarav. What Predict keeps, the
// watch or band switch, what is off until 18 and what Aarav decides at 18,
// then Agree and add Aarav.
export default function ConsentForAarav() {
  return (
    <FamilyScreen>
      <FamilyTopBar />
      <FamilyCard className="top-[149px] gap-3">
        <FamilyCardTitle>Aarav’s record</FamilyCardTitle>
        <FamilyCardText>
          To use Predict, we keep Aarav’s reports and explain them. By agreeing you say that you are over 18 and
          Aarav’s parent or guardian.
        </FamilyCardText>
        <ShareSwitch label="Watch or band data" />
        <div role="list" className="flex flex-col gap-3">
          <FactCard title="Off until 18">Scores, streak nudges, ranked challenges.</FactCard>
          <FactCard title="At 18, Aarav decides">Your access ends unless Aarav shares it. You are told before.</FactCard>
        </div>
        <PredictButton block>Agree and add Aarav</PredictButton>
      </FamilyCard>
    </FamilyScreen>
  )
}
