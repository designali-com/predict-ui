import { FileText } from "lucide-react"
import { PredictButton } from "@workspace/ui/predict/app/predict-button"

import { CapturePage } from "./parts"

export const title = "Report scan (camera)"

// Figma 915:1158: Quick log, scanning a lab report. The lavender page icon,
// "Scan your report", "Lay the page flat in good light." and the Scan action.

export default function ReportScanCamera() {
  return (
    <CapturePage icon={<FileText />} title="Scan your report" text="Lay the page flat in good light.">
      <PredictButton block>Scan</PredictButton>
    </CapturePage>
  )
}
