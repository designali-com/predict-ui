import { Activity, Heart, TrendingUp } from "lucide-react"

import { OverviewPage } from "./parts"

export const title = "Wearable: Heart / Heart overview"

// Figma 903:6816: Heart, last night and today: resting heart rate 58 bpm,
// walking average 96 bpm and hourly heart rate mean 72, each opening its page.
export default function WearableHeartHeartOverview() {
  return (
    <OverviewPage
      title="Heart"
      lead="Last night and today"
      rows={[
        { icon: <Heart />, title: "Resting heart rate", meta: "58 bpm" },
        { icon: <Activity />, title: "Walking average", meta: "96 bpm" },
        { icon: <TrendingUp />, title: "Hourly heart rate", meta: "Mean 72" },
      ]}
    />
  )
}
