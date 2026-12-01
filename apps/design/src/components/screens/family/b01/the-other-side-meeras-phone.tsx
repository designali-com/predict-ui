import { FamilyRow, PredictButton } from "@workspace/ui/predict/app"

import { FAMILY_ASSETS, FamilyCard, FamilyCardTitle, FamilyRing, FamilyScreen, FamilyTopBar } from "./parts"

export const title = "The other side: Meera’s phone"

// Figma 1238:53627: Family on Meera's phone. Rohan large on the ring, "Rohan
// sees 2 things", who can see her with Pause and Change, and Say hello to Rohan.
export default function TheOtherSide() {
  return (
    <FamilyScreen>
      <FamilyRing
        large
        center={{ name: "Rohan", src: FAMILY_ASSETS.manLarge }}
        title="Rohan sees 2 things"
        description="Mood, steps and activity"
      />
      <FamilyTopBar owner="meera" />

      <FamilyCard className="top-[335px] gap-1.5">
        <FamilyCardTitle>Who can see me</FamilyCardTitle>
        <div role="list">
          <FamilyRow title="Rohan" status="Looked today, 9:02 am" />
        </div>
        <div className="flex gap-2.5">
          <PredictButton variant="accent" className="flex-1 text-[15px] leading-5">
            Pause
          </PredictButton>
          <PredictButton variant="accent" className="flex-1 text-[15px] leading-5">
            Change
          </PredictButton>
        </div>
      </FamilyCard>

      <FamilyCard className="top-[540px] gap-1.5">
        <div role="list">
          <FamilyRow title="Rohan, son" status="Nothing shared yet" className="h-[42px]" />
        </div>
        <PredictButton block>Say hello to Rohan</PredictButton>
      </FamilyCard>
    </FamilyScreen>
  )
}
