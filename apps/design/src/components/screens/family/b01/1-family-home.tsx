import { AppProgress, FamilyRow, Greeting, PredictButton } from "@workspace/ui/predict/app"

import { APP_ASSETS } from "../../assets"
import { FAMILY_ASSETS, FamilyCard, FamilyCardText, FamilyCardTitle, FamilyRing, FamilyScreen } from "./parts"

export const title = "1 Family home"

// Figma 976:5112: Family home on Rohan's phone. The family on the ring with
// "No one has asked for help", who said what lately, and the Family ring card
// with Send invite and Add a child.
export default function FamilyHome() {
  return (
    <FamilyScreen>
      <FamilyRing
        center={{ name: "Suresh", src: FAMILY_ASSETS.man }}
        title="No one has asked for help"
        description="Last heard: Suresh, today"
      />
      <Greeting name="Rohan" avatarSrc={APP_ASSETS.avatarRohan} className="absolute inset-x-0 top-0" />

      <FamilyCard className="top-[333px] gap-1.5">
        <div role="list" aria-label="Family">
          <FamilyRow title="Meera" status="Said how they feel, 8:10 am" />
          <FamilyRow title="Suresh" status="Steps, today" />
          <FamilyRow title="Priya" status="Nothing shared yet" />
        </div>
      </FamilyCard>

      <FamilyCard className="top-[570px] gap-3">
        <FamilyCardTitle>Family ring</FamilyCardTitle>
        <FamilyCardText>Together, 75% of the way. Day 3 of 7.</FamilyCardText>
        <AppProgress value={75} aria-label="Family ring progress" />
        <div className="flex flex-col items-center gap-[9px] pt-3">
          <PredictButton className="w-[290px]">Send invite</PredictButton>
          <PredictButton variant="accent" size="lg" block className="text-[15px] leading-5">
            Add a child
          </PredictButton>
        </div>
      </FamilyCard>
    </FamilyScreen>
  )
}
