import { PredictButton } from "@workspace/ui/predict/app"

import { FamilyScreen, FamilyTopBar } from "../b01/parts"
import { ChallengeCard, GoalRing, MemberProgress } from "./parts"

export const title = "C4 Week complete"

// Figma 1248:56028: the Family ring week is over. 75% together from 23 to 29
// Nov, each person's bar and Start another week.
export default function WeekComplete() {
  return (
    <FamilyScreen>
      <FamilyTopBar />
      <ChallengeCard title="Week complete" lead="23 to 29 Nov. You filled it together.">
        <GoalRing value="75%" label="together" progress={75} />
        <div role="list" aria-label="Family" className="flex flex-col gap-3">
          <MemberProgress name="Meera" value={80} />
          <MemberProgress name="Priya" status="Taking part" />
          <MemberProgress name="Suresh" value={70} />
          <MemberProgress name="You" value={75} />
        </div>
        <PredictButton block className="mt-5">
          Start another week
        </PredictButton>
      </ChallengeCard>
    </FamilyScreen>
  )
}
