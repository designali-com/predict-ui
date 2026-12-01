import { PredictButton } from "@workspace/ui/predict/app"

import { SheetOption, SheetPage } from "./parts"

export const title = "Wearable: Shared / Sheet: source comparison"

// Figma 903:8923: a sheet comparing the Apple Watch (58 bpm) and home scale (61 bpm) readings, "Use watch".
export default function WearableSharedSheetSourceComparison() {
  return (
    <SheetPage title="Compare sources" description="Which device said what.">
      <SheetOption title="Apple Watch" text="58 bpm" />
      <SheetOption title="Home scale" text="61 bpm" />
      <PredictButton block>Use watch</PredictButton>
    </SheetPage>
  )
}
