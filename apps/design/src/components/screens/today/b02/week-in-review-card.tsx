import { Activity } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { TodayPage, TopCard, TopCardActions, TopCardHeader, TopCardText } from "./parts"

export const title = "Week in review card"

// Figma 1111:12469: Today with the "Your week in review" card at the top of the ring:
// what changed and the next small step, with Read it and Stop these.

export default function WeekInReviewCard() {
  return (
    <TodayPage>
      <TopCard>
        <TopCardHeader icon={<Activity strokeWidth={1.5} />}>Your week in review</TopCardHeader>
        <TopCardText>What changed, then and now, and the next small step.</TopCardText>
        <TopCardActions>
          <PredictButton size="md" className="w-[166px]">
            Read it
          </PredictButton>
          <PredictButton variant="ghost" size="md" className="w-[166px] text-brand dark:text-primary">
            Stop these
          </PredictButton>
        </TopCardActions>
      </TopCard>
    </TodayPage>
  )
}
