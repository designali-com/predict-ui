import { PredictButton } from "@workspace/ui/predict/app"

import { SheetOption, SheetPage } from "./parts"

export const title = "Sheet: device switch or gap"

// Figma 915:7318: a sheet over the dimmed page: the watch changed on 4 Nov, from Apple Watch to Garmin.
export default function SheetDeviceSwitchOrGap() {
  return (
    <SheetPage title="Device changed" description="You switched watches on 4 Nov.">
      <SheetOption title="Before" text="Apple Watch" />
      <SheetOption title="After" text="Garmin" />
      <PredictButton block>Got it</PredictButton>
    </SheetPage>
  )
}
