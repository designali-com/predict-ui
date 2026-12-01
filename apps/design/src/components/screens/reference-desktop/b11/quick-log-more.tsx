import { Camera, FileText, MessageSquare, Pill } from "lucide-react"

import { DesktopPage, GoodToKnow, RowsCard } from "./parts"

export const title = "Quick log / More"

// Figma 903:15711: more ways to log on desktop, chat, camera, report scan and medicines, each a row with a chevron.
export default function QuickLogMore() {
  return (
    <DesktopPage title="More ways to log" aside={<GoodToKnow />}>
      <RowsCard
        rows={[
          { icon: <MessageSquare />, title: "Chat", meta: "Type or talk" },
          { icon: <Camera />, title: "Camera", meta: "Photo or barcode" },
          { icon: <FileText />, title: "Report scan", meta: "Lab pages" },
          { icon: <Pill />, title: "Medicines", meta: "Doses" },
        ]}
      />
    </DesktopPage>
  )
}
