import { FileText } from "lucide-react"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { CapturePage } from "./parts"

export const title = "Quick log / Report scan"

// Figma 903:5297: Quick log, scanning a lab report. The lavender page disc,
// "Scan your report", "Lay the page flat in good light." and Scan.

export default function QuickLogReportScan() {
  return (
    <CapturePage icon={<FileText />} title="Scan your report" text="Lay the page flat in good light.">
      <PredictButton block>Scan</PredictButton>
    </CapturePage>
  )
}
