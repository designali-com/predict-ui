import { PlanHeader } from "@workspace/ui/predict/app/plans"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { InfoTile, NoteTile, PlanCard, PlansPage } from "./parts"

export const title = "GLP-1, not prescribed"

// Figma 1278:57753: a GLP-1 record for a medicine no doctor prescribed: what stays on,
// what stays off, and a nudge to talk to a doctor or keep the record only.

export default function Glp1NotPrescribed() {
  return (
    <PlansPage>
      <PlanCard>
        <PlanHeader title="GLP-1 record" description="Not prescribed by a doctor" />
        <div className="flex flex-col gap-2.5">
          <InfoTile title="Stays on">Your dose record and the warning signs</InfoTile>
          <InfoTile title="Stays off">Tips, dosing guidance and the companion</InfoTile>
          <NoteTile title="Talk to a doctor">A doctor can review this medicine with you. Predict does not.</NoteTile>
        </div>
        <PredictButton block>Talk to a doctor</PredictButton>
        <PredictButton variant="accent" block className="text-base">
          Keep the record only
        </PredictButton>
      </PlanCard>
    </PlansPage>
  )
}
