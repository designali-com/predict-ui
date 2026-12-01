import { ActivityIcon } from "lucide-react"

import { MeasureListPage } from "./parts"

export const title = "Wearable: Activity / Activity overview"

// Figma 903:7779: today's activity measures (steps, distance, active energy, exercise minutes).
export default function WearableActivityActivityOverview() {
  return (
    <MeasureListPage
      title="Activity"
      lead="Last night and today"
      rows={[
        { icon: <ActivityIcon />, title: "Steps", meta: "8,420" },
        { icon: <ActivityIcon />, title: "Distance", meta: "6.1 km" },
        { icon: <ActivityIcon />, title: "Active energy", meta: "420 kcal" },
        { icon: <ActivityIcon />, title: "Exercise minutes", meta: "34 min" },
      ]}
    />
  )
}
