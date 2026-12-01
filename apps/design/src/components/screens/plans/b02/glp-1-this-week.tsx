import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { InfoTile, PlanCard, PlanCardHeaderMore, PlansPage } from "./parts"

export const title = "GLP-1 this week"

// Figma 1278:59240: GLP-1 support, week 2: protein so far, the Sunday check-in,
// two strength sessions, where to get help, and Log a meal.

export default function Glp1ThisWeek() {
  return (
    <PlansPage>
      <PlanCard className="gap-3">
        <PlanCardHeaderMore title="This week" description="GLP-1 support, week 2" />
        <div className="flex flex-col gap-2.5">
          <InfoTile title="Protein">About 28 g so far, from your nutrition plan</InfoTile>
          <InfoTile title="Weekly check-in">Opens on Sunday, your dose day</InfoTile>
          <InfoTile title="Strength">Two short sessions</InfoTile>
          <InfoTile title="Need help?">Log how you feel, or reach a person</InfoTile>
        </div>
        <PredictButton block>Log a meal</PredictButton>
      </PlanCard>
    </PlansPage>
  )
}
