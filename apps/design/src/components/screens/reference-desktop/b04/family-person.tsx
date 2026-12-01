import { GaugeIcon, HeartIcon, MoonIcon } from "lucide-react"

import { DesktopRefPage, RowsCard } from "./parts"

export const title = "Family / Person"

// Figma 903:12686: Mum on desktop, what she shares with you: score, sleep and heart rate.
export default function FamilyPerson() {
  return (
    <DesktopRefPage title="Mum" lead="Shared with you">
      <RowsCard
        rows={[
          { Icon: GaugeIcon, title: "Score", meta: "74" },
          { Icon: MoonIcon, title: "Sleep", meta: "6.8 h" },
          { Icon: HeartIcon, title: "Heart rate", meta: "66 bpm" },
        ]}
      />
    </DesktopRefPage>
  )
}
