import { Download } from "lucide-react"

import { MessagePage, PrimaryAction } from "./parts"

export const title = "Care and You / Export data"

// Figma 903:13774: desktop export message, a download glyph, "Export your data" and Request export.
export default function CareAndYouExportData() {
  return (
    <MessagePage icon={Download} title="Export your data" lead="We email a file within a day.">
      <PrimaryAction>Request export</PrimaryAction>
    </MessagePage>
  )
}
