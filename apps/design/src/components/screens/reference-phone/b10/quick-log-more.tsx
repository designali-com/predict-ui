import { CameraIcon, FileTextIcon, MessageSquareIcon, PillIcon } from "lucide-react"

import { GoodToKnow, MeasureList, WhitePage } from "./parts"

export const title = "Quick log / More"

// Figma 903:5748: More ways to log. Chat (type or talk), Camera (photo or
// barcode), Report scan (lab pages) and Medicines (doses), with a note.
export default function QuickLogMore() {
  return (
    <WhitePage title="More ways to log">
      <MeasureList
        rows={[
          { icon: <MessageSquareIcon />, title: "Chat", meta: "Type or talk" },
          { icon: <CameraIcon />, title: "Camera", meta: "Photo or barcode" },
          { icon: <FileTextIcon />, title: "Report scan", meta: "Lab pages" },
          { icon: <PillIcon />, title: "Medicines", meta: "Doses" },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </WhitePage>
  )
}
