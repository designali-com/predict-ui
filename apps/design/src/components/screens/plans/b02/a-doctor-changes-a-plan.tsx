import { PlanHeader, PlanHeaderAction, PlanTile, PlanTileEyebrow, PlanTileText, PlanTileTitle } from "@workspace/ui/predict/app/plans"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { PlanCard, PlanRows, PlansPage } from "./parts"

export const title = "A doctor changes a plan"

// Figma 1278:58469: Plans, 4 running and 2 due: lunch is due now ("Log my usual lunch"),
// over the list of plans with Nutrition on day 4 (scrolls under the dock).

export default function ADoctorChangesAPlan() {
  return (
    <PlansPage>
      <PlanCard>
        <PlanHeader
          title="Plans"
          description="4 plans, 2 due today"
          action={<PlanHeaderAction>Add a plan</PlanHeaderAction>}
        />
        <PlanTile padding="lg">
          <PlanTileEyebrow>Due now</PlanTileEyebrow>
          <PlanTileTitle>Lunch</PlanTileTitle>
          <PlanTileText>Your usual: dal, rice, curd. About 24 g protein.</PlanTileText>
          <PredictButton block>Log my usual lunch</PredictButton>
        </PlanTile>
        <PlanRows plans={["ldl", "retest", "nutrition", "exercise", "glp1", "vitaminD", "magnesium", "modes"]} />
      </PlanCard>
    </PlansPage>
  )
}
