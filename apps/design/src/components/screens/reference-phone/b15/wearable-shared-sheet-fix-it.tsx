import { PredictButton } from "@workspace/ui/predict/app"

import { SummaryCard, WearableSheet } from "./parts"

export const title = "Wearable: Shared / Sheet: fix it"

// Figma 903:8969: bottom sheet over the blacked-out page. "Fix this value": edit or remove it, then Save.

export default function WearableSharedSheetFixIt() {
  return (
    <WearableSheet title="Fix this value" description="Correct or remove it.">
      <SummaryCard title="Edit value" detail="Change" />
      <SummaryCard title="Remove" detail="Delete" />
      <PredictButton block>Save</PredictButton>
    </WearableSheet>
  )
}
