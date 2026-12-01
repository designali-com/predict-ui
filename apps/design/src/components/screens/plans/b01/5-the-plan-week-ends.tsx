import {
  PlanHeader,
  PlanTile,
  PlanTileButton,
  PlanTileText,
  PlanTileTitle,
  PlanWeekStrip,
} from "@workspace/ui/predict/app/plans"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { PlansCard, PlansScene } from "./parts"

export const title = "5 The plan week ends"

const STEPS = [
  { title: "Log lunch at the same time", text: "You set the time." },
  { title: "Plan dinner the day before", text: "For the busy days." },
  { title: "Same as this week", text: "Nothing new." },
] as const

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

// Figma 1278:56046: the end of the first plan week, meals logged on 5 of 7 days, and one small step to pick if you like.
export default function ThePlanWeekEnds() {
  return (
    <PlansScene>
      <PlansCard className="items-center">
        <PlanHeader title="Your plan week" description="Nutrition, days 1 to 7" className="px-1.5" />
        <div className="flex w-full flex-col gap-2.5">
          <PlanTile padding="lg" className="gap-1">
            <PlanTileTitle>You logged meals on 5 of 7 days</PlanTileTitle>
            <PlanTileText>Open days stay open. You can still add a meal.</PlanTileText>
            <PlanWeekStrip days={[true, true, false, true, true, false, true]} labels={DAYS} />
          </PlanTile>
          <p className="text-[17px] leading-[1.25] font-medium text-foreground">Pick one small step, if you like</p>
          {STEPS.map((step) => (
            <PlanTileButton key={step.title}>
              <PlanTileTitle>{step.title}</PlanTileTitle>
              <PlanTileText>{step.text}</PlanTileText>
            </PlanTileButton>
          ))}
        </div>
        <PredictButton variant="soft" block className="text-base leading-6 text-brand dark:text-primary">
          Not now
        </PredictButton>
      </PlansCard>
    </PlansScene>
  )
}
