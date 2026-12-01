import { PlanHeader } from "@workspace/ui/predict/app/plans"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { InfoTile, NoteTile, PlanCard, PlansPage } from "./parts"

export const title = "Predict +"

// Figma 1278:57856: Predict +, the muscle-nutrition supplement Predict sells: serving,
// maker, "not a medicine", a note that no result leads here, and Start a trial.

export default function PredictPlus() {
  return (
    <PlansPage>
      <PlanCard>
        <PlanHeader title="Predict +" description="Muscle-nutrition supplement." />
        <div className="flex flex-col gap-2.5">
          <InfoTile title="Daily serving">One scoop with water.</InfoTile>
          <InfoTile title="Made by">A contract manufacturer.</InfoTile>
          <InfoTile title="Not a medicine">Ask your doctor first.</InfoTile>
          <NoteTile title="This is a product we sell">Predict never chooses it for you. No result leads here.</NoteTile>
        </div>
        <PredictButton block>Start a trial</PredictButton>
      </PlanCard>
    </PlansPage>
  )
}
