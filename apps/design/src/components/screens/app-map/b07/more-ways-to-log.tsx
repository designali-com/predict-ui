import { Camera, FileText, MessageSquare, Pill } from "lucide-react"

import { GoodToKnow, MeasureList, PlainPage } from "./parts"

export const title = "More ways to log"

// Figma 915:887: More ways to log. Chat (type or talk), Camera (photo or
// barcode), Report scan (lab pages) and Medicines (doses), with a note.
export default function MoreWaysToLog() {
  return (
    <PlainPage title="More ways to log" back>
      <MeasureList
        rows={[
          { icon: <MessageSquare />, title: "Chat", meta: "Type or talk" },
          { icon: <Camera />, title: "Camera", meta: "Photo or barcode" },
          { icon: <FileText />, title: "Report scan", meta: "Lab pages" },
          { icon: <Pill />, title: "Medicines", meta: "Doses" },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </PlainPage>
  )
}
