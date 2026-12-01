import { FileTextIcon, WatchIcon } from "lucide-react"

import { DesktopRefPage, RowsCard } from "./parts"

export const title = "AI, voice, tablet / Sources"

// Figma 903:13988: Sources on desktop, where an answer came from: Apple Watch sleep and a lab report.
export default function AiVoiceTabletSources() {
  return (
    <DesktopRefPage title="Sources" lead="Where this answer came from">
      <RowsCard
        rows={[
          { Icon: WatchIcon, title: "Sleep, last 14 nights", meta: "Apple Watch" },
          { Icon: FileTextIcon, title: "Lab report", meta: "Nov 2026" },
        ]}
      />
    </DesktopRefPage>
  )
}
