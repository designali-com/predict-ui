import { DownloadIcon } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app"

import { CentredState, WhitePage } from "./parts"

export const title = "Export your data"

// Figma 915:6339: You, exporting your data. A download icon in a lavender
// disc, "We email a file within a day." and Request export.

export default function ExportYourData() {
  return (
    <WhitePage back={false}>
      <CentredState
        icon={<DownloadIcon strokeWidth={1.5} />}
        title="Export your data"
        text="We email a file within a day."
      />
      <PredictButton block>Request export</PredictButton>
    </WhitePage>
  )
}
