import { Activity, Heart, TrendingUp } from "lucide-react"

import { DesktopPage, GoodToKnow, PLACEHOLDER, RowsCard } from "./parts"

export const title = "Wearable: Heart / Heart overview"

// Figma 903:17993: heart overview, last night and today. Resting heart rate 58 bpm, walking average 96 bpm, hourly mean 72, and a Good to know note.
export default function WearableHeartHeartOverview() {
  return (
    <DesktopPage title="Heart" lead="Last night and today" aside={<GoodToKnow>{PLACEHOLDER}</GoodToKnow>}>
      <RowsCard
        rows={[
          { icon: <Heart strokeWidth={1.5} />, title: "Resting heart rate", meta: "58 bpm" },
          { icon: <Activity strokeWidth={1.5} />, title: "Walking average", meta: "96 bpm" },
          { icon: <TrendingUp strokeWidth={1.5} />, title: "Hourly heart rate", meta: "Mean 72" },
        ]}
      />
    </DesktopPage>
  )
}
