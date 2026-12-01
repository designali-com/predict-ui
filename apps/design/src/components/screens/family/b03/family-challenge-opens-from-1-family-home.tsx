import { ChangeCard, PredictButton } from "@workspace/ui/predict/app"

import { FamilyScreen, FamilyTopBar } from "../b01/parts"
import { ChallengeCard, GoalRing } from "./parts"

export const title = "Family challenge · opens from 1 Family home"

// Figma 1248:55374: the invitation to the Family ring step challenge. The
// 10K daily goal ring, what others see, that you can leave any time, Join and
// Not now.
export default function FamilyChallenge() {
  return (
    <FamilyScreen>
      <FamilyTopBar />
      <ChallengeCard title="Family ring" lead="Steps, 7 days from 23 Nov. Adults only.">
        <GoalRing value="10K" label="your daily goal" progress={75} />
        <div role="list" aria-label="How it works" className="flex flex-col gap-3">
          <ChangeCard title="Others see your percent">Never your step count, sleep or results.</ChangeCard>
          <ChangeCard title="Leave any time">Nobody is told.</ChangeCard>
        </div>
        <PredictButton block>Join</PredictButton>
        <PredictButton variant="accent" block className="text-[15px] leading-5">
          Not now
        </PredictButton>
      </ChallengeCard>
    </FamilyScreen>
  )
}
