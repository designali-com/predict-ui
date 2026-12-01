import { ScanText } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { DesktopShell, IconPrompt } from "./parts"

export const title = "Quick log / Report scan"

// Figma 903:14620: scan a paper report prompt, with a Scan action.
export default function QuickLogReportScan() {
  return (
    <DesktopShell>
      <IconPrompt
        icon={<ScanText />}
        title="Scan your report"
        lead="Lay the page flat in good light."
        actions={<PredictButton>Scan</PredictButton>}
      />
    </DesktopShell>
  )
}
