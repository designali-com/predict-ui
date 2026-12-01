import { ActivityIcon, DropletIcon, HeartIcon, MoonIcon } from "lucide-react"

import { MeasureListPage } from "./parts"

export const title = "Wearable: Shared / All measures list"

// Figma 903:8815: every wearable group (Heart, HRV, Sleep, Activity, Glucose) with its count of measures.
export default function WearableSharedAllMeasuresList() {
  return (
    <MeasureListPage
      title="All measures"
      lead="Latest readings"
      rows={[
        { icon: <HeartIcon />, title: "Heart", meta: "4 measures" },
        { icon: <HeartIcon />, title: "HRV", meta: "3 measures" },
        { icon: <MoonIcon />, title: "Sleep", meta: "8 measures" },
        { icon: <ActivityIcon />, title: "Activity", meta: "5 measures" },
        { icon: <DropletIcon />, title: "Glucose", meta: "4 measures" },
      ]}
    />
  )
}
