import { PredictButton } from "@workspace/ui/predict/app"

import { SummaryCard, WearableSheet } from "./parts"

export const title = "Wearable: Shared / Sheet: how sure are we"

// Figma 903:8992: bottom sheet over the blacked-out page. "How sure are we?": the source (watch, worn all night), 92 % coverage, and Close.

export default function WearableSharedSheetHowSureAreWe() {
  return (
    <WearableSheet title="How sure are we?" description="Confidence in this reading.">
      <SummaryCard title="Source" detail="Watch, worn all night" />
      <SummaryCard title="Coverage" detail="92 %" />
      <PredictButton block>Close</PredictButton>
    </WearableSheet>
  )
}
