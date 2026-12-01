import { PredictButton } from "@workspace/ui/predict/app"

import { FamilyScreen, FamilyTopBar } from "../b01/parts"
import { ChallengeCard, GoalRing, MemberProgress } from "./parts"

export const title = "C2 Progress"

// Figma 1248:55462: day 3 of the Family ring. 75% together, each person's
// bar (Priya only taking part) and Leave challenge.
export default function Progress() {
  return (
    <FamilyScreen>
      <FamilyTopBar />
      <ChallengeCard title="Family ring" lead="Steps, day 3 of 7. Everyone fills one ring.">
        <GoalRing value="75%" label="together" progress={75} />
        <div role="list" aria-label="Family" className="flex flex-col gap-3">
          <MemberProgress name="Meera" value={80} />
          <MemberProgress name="Priya" status="Taking part" />
          <MemberProgress name="Suresh" value={70} />
          <MemberProgress name="You" value={75} />
        </div>
        <PredictButton variant="accent" block className="mt-5 text-[15px] leading-5">
          Leave challenge
        </PredictButton>
      </ChallengeCard>
    </FamilyScreen>
  )
}
