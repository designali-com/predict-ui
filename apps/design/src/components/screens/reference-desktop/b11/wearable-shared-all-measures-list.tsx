import { Activity, Droplet, Heart, HeartPulse, Moon } from "lucide-react"

import { DesktopPage, GoodToKnow, RowsCard } from "./parts"

export const title = "Wearable: Shared / All measures list"

// Figma 903:21615: every wearable measure group on desktop, heart, HRV, sleep, activity and glucose with their measure counts.
export default function WearableSharedAllMeasuresList() {
  return (
    <DesktopPage title="All measures" lead="Latest readings" aside={<GoodToKnow />}>
      <RowsCard
        rows={[
          { icon: <Heart />, title: "Heart", meta: "4 measures" },
          { icon: <HeartPulse />, title: "HRV", meta: "3 measures" },
          { icon: <Moon />, title: "Sleep", meta: "8 measures" },
          { icon: <Activity />, title: "Activity", meta: "5 measures" },
          { icon: <Droplet />, title: "Glucose", meta: "4 measures" },
        ]}
      />
    </DesktopPage>
  )
}
