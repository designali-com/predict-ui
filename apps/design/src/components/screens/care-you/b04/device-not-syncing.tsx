import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { DevicesCard, RisingSheet, SoftAction, VioletLink, YouPage } from "./parts"

export const title = "Device: not syncing"

// Figma 1282:65955: Devices with the "Home scale" sheet risen over it: nothing since Monday, Sync now, what it measures, Disconnect.

export default function DeviceNotSyncing() {
  return (
    <YouPage
      top={153}
      dock={false}
      overlay={
        <RisingSheet top={552} title="Home scale">
          <p className="w-full text-[15px] leading-[1.25] text-foreground">
            No new readings from your home scale. Nothing since Monday. Open Predict near the scale, then sync.
          </p>
          <PredictButton block>Sync now</PredictButton>
          <SoftAction block>See what it measures</SoftAction>
          <VioletLink>Disconnect</VioletLink>
        </RisingSheet>
      }
    >
      <DevicesCard />
    </YouPage>
  )
}
