import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { InfoTile, PlanCard, PlanCardHeaderMore, PlansPage } from "./parts"

export const title = "Paused"

// Figma 1278:59003: the Nutrition plan paused on 25 Nov: nothing is due, meals logged
// still count, and Resume.

export default function Paused() {
  return (
    <PlansPage>
      <PlanCard className="gap-3">
        <PlanCardHeaderMore title="Nutrition" description="Paused on 25 Nov" />
        <div className="flex flex-col gap-2.5">
          <InfoTile title="Nothing is due">Reminders for this plan are off.</InfoTile>
          <InfoTile title="Your record keeps going">Meals you log while paused still count.</InfoTile>
        </div>
        <PredictButton block>Resume</PredictButton>
      </PlanCard>
    </PlansPage>
  )
}
