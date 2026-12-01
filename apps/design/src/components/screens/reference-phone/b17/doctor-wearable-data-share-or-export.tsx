import { DownloadIcon, FileTextIcon, ShareIcon } from "lucide-react"

import { DimSheetPage, MeasureList, PrimaryAction } from "./parts"

export const title = "Doctor: wearable data / Share or export"

// Figma 903:9636: a sheet to export the wearable summary as a PDF, share it with the patient or send it to records.
export default function DoctorWearableDataShareOrExport() {
  return (
    <DimSheetPage top={462} title="Share or export" description="Wearable summary">
      <MeasureList
        rows={[
          { icon: <FileTextIcon />, title: "Export PDF" },
          { icon: <ShareIcon />, title: "Share with patient" },
          { icon: <DownloadIcon />, title: "Send to records" },
        ]}
      />
      <PrimaryAction>Done</PrimaryAction>
    </DimSheetPage>
  )
}
