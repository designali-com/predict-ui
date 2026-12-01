import { PredictButton } from "@workspace/ui/predict/app"
import { FamilyRow } from "@workspace/ui/predict/app/family"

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

export const title = "7a Nothing shared yet"

// Figma 1238:54397: Meera's page before she shares anything: Call and Say hello, then Messages, What you share and Quiet hours.
export default function NothingSharedYet() {
  return (
    <Screen>
      <FamilyPage>
        <FamilyCard>
          <PersonHeader name="Meera" src={FAMILY_ASSETS.meeraPhotoLarge} line="Mother. Last heard 8:10 am" size={57} />
          <CardButtons>
            <PredictButton block>Call</PredictButton>
            <PredictButton variant="outline" block className={`bg-lavender ${cardButtonText}`}>
              Say hello
            </PredictButton>
          </CardButtons>
        </FamilyCard>
        <FamilyCard>
          <FamilyCardTitle>Nothing here yet</FamilyCardTitle>
          <FamilyCardText>When Meera switches something on, it shows here. You can still call or message.</FamilyCardText>
          <div role="list" className="flex w-full flex-col gap-3">
            <FamilyRow title="Messages" status="None yet" className="h-12" />
            <FamilyRow title="What you share" status="Nothing yet" className="h-12" />
            <FamilyRow title="Quiet hours" status="10 pm to 7 am" className="h-12" />
          </div>
        </FamilyCard>
      </FamilyPage>
    </Screen>
  )
}
