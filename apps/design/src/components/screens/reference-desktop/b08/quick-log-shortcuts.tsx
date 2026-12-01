import { Camera, Droplet, Smile } from "lucide-react"

import { DesktopPage, GoodToKnow, RowsCard } from "./parts"

export const title = "Quick log / Shortcuts"

// Figma 903:15077: quick actions on desktop, log water, meal (camera) and mood, each a row with a chevron.
export default function QuickLogShortcuts() {
  return (
    <DesktopPage title="Shortcuts" lead="Quick actions" aside={<GoodToKnow />}>
      <RowsCard
        rows={[
          { icon: <Droplet />, title: "Log water", meta: "1 tap" },
          { icon: <Camera />, title: "Log meal", meta: "Camera" },
          { icon: <Smile />, title: "Log mood", meta: "1 tap" },
        ]}
      />
    </DesktopPage>
  )
}
