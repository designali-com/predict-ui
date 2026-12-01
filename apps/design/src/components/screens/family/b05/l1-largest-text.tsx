import { AppProgress, Greeting } from "@workspace/ui/predict/app"

import { APP_ASSETS } from "../../assets"
import { FAMILY_ASSETS, FamilyCard, FamilyCardTitle, FamilyRing, FamilyScreen } from "../b01/parts"
import { LargeFamilyRow } from "./parts"

export const title = "L1 Largest text"

// Figma 1255:57783: Family home at the largest text size. Rohan on the ring
// ("Rohan sees 2 things"), each person's status on its own 21px line, and the
// Family ring card running under the dock.
export default function LargestText() {
  return (
    <FamilyScreen>
      <FamilyRing
        large
        center={{ name: "Rohan", src: FAMILY_ASSETS.manLarge }}
        title="Rohan sees 2 things"
        description="Mood, steps and activity"
      />
      <Greeting name="Rohan" avatarSrc={APP_ASSETS.avatarRohan} className="absolute inset-x-0 top-0" />

      <FamilyCard className="top-[335px] gap-1">
        <div role="list" aria-label="Family" className="flex flex-col gap-1">
          <LargeFamilyRow name="Meera" status="Said how they feel, 8:10 am" />
          <LargeFamilyRow name="Suresh" status="Steps, today" />
          <LargeFamilyRow name="Priya" status="Nothing shared yet" />
        </div>
      </FamilyCard>

      <FamilyCard className="top-[656px] gap-4">
        <FamilyCardTitle>Family ring</FamilyCardTitle>
        <p className="text-[21px] leading-[1.4] text-subtle">Together, 75% of the way. Day 3 of 7.</p>
        <AppProgress value={75} aria-label="Family ring progress" />
      </FamilyCard>
    </FamilyScreen>
  )
}
