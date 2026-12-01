import { Activity, Droplet, Heart, Moon } from "lucide-react"

import { GoodToKnow, MeasureList, MeasuresPage } from "./parts"

export const title = "All measures list"

// Figma 915:7160: All measures, latest readings. Heart, HRV, Sleep, Activity
// and Glucose with how many measures each holds, and a Good to know note.
export default function AllMeasuresList() {
  return (
    <MeasuresPage title="All measures" lead="Latest readings">
      <MeasureList
        rows={[
          { icon: <Heart />, title: "Heart", meta: "4 measures" },
          { icon: <Heart />, title: "HRV", meta: "3 measures" },
          { icon: <Moon />, title: "Sleep", meta: "8 measures" },
          { icon: <Activity />, title: "Activity", meta: "5 measures" },
          { icon: <Droplet />, title: "Glucose", meta: "4 measures" },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </MeasuresPage>
  )
}
