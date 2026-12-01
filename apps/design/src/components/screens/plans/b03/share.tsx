import { PlanTile, PlanTileText, PlanTileTitle } from "@workspace/ui/predict/app/plans"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { HomePage, RisingSheet } from "./parts"
import { TrialEndedCard } from "./result-not-enough-data"

export const title = "Share"

// Figma 1278:60496: "Share with Dr. Mehta" risen over the ended trial: what
// Dr. Mehta sees (sleep, HRV, the range, marked days), shared whole. Share.

export default function Share() {
  return (
    <HomePage>
      <TrialEndedCard />
      <RisingSheet top={499} title="Share with Dr. Mehta">
        <PlanTile padding="lg" className="gap-1">
          <PlanTileTitle>What Dr. Mehta sees</PlanTileTitle>
          <PlanTileText>Total sleep, HRV, the range and your marked days</PlanTileText>
        </PlanTile>
        <PlanTile padding="lg" className="gap-1">
          <PlanTileTitle>Shared whole</PlanTileTitle>
          <PlanTileText>Every measure it recorded, judged or not.</PlanTileText>
        </PlanTile>
        <PredictButton block>Share</PredictButton>
      </RisingSheet>
    </HomePage>
  )
}
