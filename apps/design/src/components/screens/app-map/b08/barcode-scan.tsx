import { Search } from "lucide-react"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { CapturePage } from "./parts"

export const title = "Barcode scan"

// Figma 915:1141: Quick log by barcode. The lavender search icon, "Scan a
// barcode", "Hold steady on the label." and Cancel while it looks.

export default function BarcodeScan() {
  return (
    <CapturePage icon={<Search />} title="Scan a barcode" text="Hold steady on the label.">
      <PredictButton block>Cancel</PredictButton>
    </CapturePage>
  )
}
