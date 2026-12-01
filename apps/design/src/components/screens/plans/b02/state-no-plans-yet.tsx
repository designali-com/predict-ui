import { PlanHeader } from "@workspace/ui/predict/app/plans"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { InfoTile, PlanCard, PlansPage } from "./parts"

export const title = "State: no plans yet"

// Figma 1278:58070: Plans with none running: "Your plans will show here" and Add a plan.

export default function StateNoPlansYet() {
  return (
    <PlansPage>
      <PlanCard>
        <PlanHeader title="Plans" description="None running" />
        <InfoTile title="Your plans will show here">Start one, or your doctor can set one.</InfoTile>
        <PredictButton block>Add a plan</PredictButton>
      </PlanCard>
    </PlansPage>
  )
}
