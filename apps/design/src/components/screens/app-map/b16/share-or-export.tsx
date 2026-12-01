import { DownloadIcon, FileTextIcon, ShareIcon } from "lucide-react"

import { PredictButton } from "@workspace/ui/predict/app"

import { MeasureList, SheetScreen } from "./parts"

export const title = "Share or export"

// Figma 915:12195: Doctor view, a bottom sheet over the darkened page. Export
// PDF, share with patient or send to records, then Done.

export default function ShareOrExport() {
  return (
    <SheetScreen title="Share or export" description="Wearable summary">
      <MeasureList
        rows={[
          { icon: <FileTextIcon />, title: "Export PDF" },
          { icon: <ShareIcon />, title: "Share with patient" },
          { icon: <DownloadIcon />, title: "Send to records" },
        ]}
      />
      <PredictButton block>Done</PredictButton>
    </SheetScreen>
  )
}
