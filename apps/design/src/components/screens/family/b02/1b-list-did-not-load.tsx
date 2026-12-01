import { PredictButton } from "@workspace/ui/predict/app"

import { Screen } from "../../screen"
import { FamilyCard, FamilyCardText, FamilyCardTitle, FamilyHome } from "./parts"

export const title = "1b List did not load"

// Figma 1238:54007: the family home without its ring, one card saying the list did not load, with Try again.
export default function ListDidNotLoad() {
  return (
    <Screen>
      <FamilyHome cardsTop={149}>
        <FamilyCard role="alert">
          <FamilyCardTitle>This list did not load</FamilyCardTitle>
          <FamilyCardText>Check your connection. Nothing has changed about who can see your record.</FamilyCardText>
          <PredictButton block>Try again</PredictButton>
        </FamilyCard>
      </FamilyHome>
    </Screen>
  )
}
