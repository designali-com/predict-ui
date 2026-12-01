import { Search } from "lucide-react"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { CapturePage } from "./parts"

export const title = "Quick log / Barcode"

// Figma 903:5285: Quick log by barcode. The lavender search disc, "Scan a
// barcode", "Hold steady on the label." and Cancel while it looks.

export default function QuickLogBarcode() {
  return (
    <CapturePage icon={<Search />} title="Scan a barcode" text="Hold steady on the label.">
      <PredictButton block>Cancel</PredictButton>
    </CapturePage>
  )
}
