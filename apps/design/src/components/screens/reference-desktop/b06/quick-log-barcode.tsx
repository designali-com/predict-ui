import { ScanBarcode } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { DesktopShell, IconPrompt } from "./parts"

export const title = "Quick log / Barcode"

// Figma 903:14575: barcode scanner prompt on desktop, with a Cancel action.
export default function QuickLogBarcode() {
  return (
    <DesktopShell>
      <IconPrompt
        icon={<ScanBarcode />}
        title="Scan a barcode"
        lead="Hold steady on the label."
        actions={<PredictButton>Cancel</PredictButton>}
      />
    </DesktopShell>
  )
}
