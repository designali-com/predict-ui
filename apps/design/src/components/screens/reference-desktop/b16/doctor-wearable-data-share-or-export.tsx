import { Download, FileText, Share } from "lucide-react"

import { Actions, DoctorDialog, RowsCard } from "./parts"

export const title = "Doctor: wearable data / Share or export"

// Figma 903:23271: the "Share or export" dialog for the wearable summary: export PDF, share with patient, send to records; Done.
export default function DoctorWearableDataShareOrExport() {
  return (
    <DoctorDialog
      id="share-or-export"
      active="dashboard"
      title="Share or export"
      text="Wearable summary"
      actions={<Actions primary="Done" />}
    >
      <RowsCard
        tile={false}
        rows={[
          { icon: <FileText />, title: "Export PDF" },
          { icon: <Share />, title: "Share with patient" },
          { icon: <Download />, title: "Send to records" },
        ]}
      />
    </DoctorDialog>
  )
}
