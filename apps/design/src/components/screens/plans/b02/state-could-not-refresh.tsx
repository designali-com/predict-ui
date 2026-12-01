import { PlanHeader, PlanHeaderAction, PlanTile, PlanTileEyebrow, PlanTileText, PlanTileTitle } from "@workspace/ui/predict/app/plans"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { PlanCard, PlanRows, PlansPage } from "./parts"

export const title = "State: could not refresh"

// Figma 1278:58180: Plans offline: "Your plans did not refresh" with Try again, over the
// last saved list of plans (scrolls under the dock).

export default function StateCouldNotRefresh() {
  return (
    <PlansPage>
      <PlanCard>
        <PlanHeader
          title="Plans"
          description="Last saved on this phone"
          action={<PlanHeaderAction>Add a plan</PlanHeaderAction>}
        />
        <PlanTile padding="lg" role="status">
          <PlanTileEyebrow>No connection</PlanTileEyebrow>
          <PlanTileTitle>Your plans did not refresh</PlanTileTitle>
          <PlanTileText>These are your last saved plans.</PlanTileText>
          <PredictButton block>Try again</PredictButton>
        </PlanTile>
        <PlanRows plans={["ldl", "retest", "nutrition", "exercise", "glp1", "vitaminD", "magnesium", "modes"]} />
      </PlanCard>
    </PlansPage>
  )
}
