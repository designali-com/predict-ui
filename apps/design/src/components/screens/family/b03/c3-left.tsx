import { FamilyRow, Greeting, PredictButton } from "@workspace/ui/predict/app"

import { APP_ASSETS } from "../../assets"
import { FAMILY_ASSETS, FamilyCard, FamilyCardText, FamilyCardTitle, FamilyScreen } from "../b01/parts"
import { NearFamilyRing } from "./parts"

export const title = "C3 Left"

// Figma 1248:55561: Family home after Rohan left the challenge. The ring with
// the near family, who said what lately, and the Family ring card: "You are
// not taking part" with Invite someone.
export default function Left() {
  return (
    <FamilyScreen>
      <NearFamilyRing
        center={{ name: "Suresh", src: FAMILY_ASSETS.man }}
        sides={[
          { name: "Meera", src: FAMILY_ASSETS.meera, step: -1.2 },
          { name: "Priya", src: FAMILY_ASSETS.meera, step: 1.22 },
        ]}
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

      <FamilyCard className="top-[581px] gap-3">
        <FamilyCardTitle>Family ring</FamilyCardTitle>
        <FamilyCardText>Day 3 of 7. You are not taking part.</FamilyCardText>
        <PredictButton block>Invite someone</PredictButton>
      </FamilyCard>
    </FamilyScreen>
  )
}
