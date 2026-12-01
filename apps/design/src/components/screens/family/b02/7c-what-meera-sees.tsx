import { PredictButton } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import {
  CardButtons,
  FAMILY_ASSETS,
  FamilyCard,
  FamilyCardText,
  FamilyCardTitle,
  FamilyPage,
  PersonHeader,
  cardButtonText,
} from "./parts"

export const title = "7c What Meera sees"

// Figma 1243:54565: Meera's view of Rohan: his name and photo with Call and Message, and nothing else until he switches something on.
export default function WhatMeeraSees() {
  return (
    <Screen>
      <FamilyPage>
        <FamilyCard className="gap-1.5">
          <PersonHeader name="Rohan" src={FAMILY_ASSETS.rohanPhoto} line="Son. Nothing shared with you yet" size={57} />
          <CardButtons>
            <PredictButton variant="accent" block className={cardButtonText}>
              Call
            </PredictButton>
            <PredictButton variant="accent" block className={cardButtonText}>
              Message
            </PredictButton>
          </CardButtons>
        </FamilyCard>
        <FamilyCard>
          <FamilyCardTitle>This is Meera’s view of you</FamilyCardTitle>
          <FamilyCardText>Your name and photo. Nothing else, until you switch something on.</FamilyCardText>
        </FamilyCard>
      </FamilyPage>
    </Screen>
  )
}
