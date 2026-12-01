import { LockIcon } from "lucide-react"

import { GoodToKnow, MeasureList, WhitePage } from "./parts"

export const title = "DXA overview (reserved)"

// Figma 915:10260: DXA scan, reserved for later. Body fat and Lean mass, both
// Not available, then a note. (The app map shows this frame dimmed.)
export default function DxaOverviewReserved() {
  return (
    <WhitePage title="DXA scan" lead="Reserved for later">
      <MeasureList
        rows={[
          { title: "Body fat", meta: "Not available", icon: <LockIcon strokeWidth={1.75} /> },
          { title: "Lean mass", meta: "Not available", icon: <LockIcon strokeWidth={1.75} /> },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </WhitePage>
  )
}
