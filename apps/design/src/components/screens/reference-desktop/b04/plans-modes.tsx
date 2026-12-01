import { ActivityIcon, HeartIcon, ShieldIcon, LuggageIcon } from "lucide-react"

import { DesktopRefPage, RowsCard } from "./parts"

export const title = "Plans / Modes"

// Figma 903:12392: Plans modes on desktop, a list of coaching modes (Standard on) and a Good to know note.
export default function PlansModes() {
  return (
    <DesktopRefPage title="Modes" lead="Pick how Predict coaches you">
      <RowsCard
        rows={[
          { Icon: ShieldIcon, title: "Standard", meta: "On" },
          { Icon: HeartIcon, title: "Recovery", meta: "Off" },
          { Icon: LuggageIcon, title: "Travel", meta: "Off" },
          { Icon: ActivityIcon, title: "Training", meta: "Off" },
        ]}
      />
    </DesktopRefPage>
  )
}
