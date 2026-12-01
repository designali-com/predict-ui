import { PredictButton } from "@workspace/ui/predict/app"

import { SummaryCard, WearableSheet } from "./parts"

export const title = "Wearable: Shared / Sheet: device switch or gap"

// Figma 903:8946: bottom sheet over the blacked-out page. "Device changed", before Apple Watch, after Garmin, and Got it.

export default function WearableSharedSheetDeviceSwitchOrGap() {
  return (
    <WearableSheet title="Device changed" description="You switched watches on 4 Nov.">
      <SummaryCard title="Before" detail="Apple Watch" />
      <SummaryCard title="After" detail="Garmin" />
      <PredictButton block>Got it</PredictButton>
    </WearableSheet>
  )
}
