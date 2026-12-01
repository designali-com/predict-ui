import { MoonIcon } from "lucide-react"

import { OverviewPage } from "./parts"

export const title = "Wearable: Sleep / Sleep overview"

// Figma 903:7466: Sleep, last night and today. Time asleep 7 h 12 m, Sleep
// stages (4 stages), Sleep efficiency 91 %, and a Good to know note.
export default function WearableSleepSleepOverview() {
  return (
    <OverviewPage
      title="Sleep"
      lead="Last night and today"
      rows={[
        { icon: <MoonIcon />, title: "Time asleep", meta: "7 h 12 m" },
        { icon: <MoonIcon />, title: "Sleep stages", meta: "4 stages" },
        { icon: <MoonIcon />, title: "Sleep efficiency", meta: "91 %" },
      ]}
    />
  )
}
