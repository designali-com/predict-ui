import { FileTextIcon, WatchIcon } from "lucide-react"

import { GoodToKnow, MeasureList, WhitePage } from "./parts"

export const title = "Answer sources"

// Figma 915:3139: Sources, where this answer came from. Sleep, last 14 nights
// from Apple Watch, and the Nov 2026 lab report, then a note.
export default function AnswerSources() {
  return (
    <WhitePage title="Sources" lead="Where this answer came from">
      <MeasureList
        rows={[
          { title: "Sleep, last 14 nights", meta: "Apple Watch", icon: <WatchIcon strokeWidth={1.75} /> },
          { title: "Lab report", meta: "Nov 2026", icon: <FileTextIcon strokeWidth={1.75} /> },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </WhitePage>
  )
}
