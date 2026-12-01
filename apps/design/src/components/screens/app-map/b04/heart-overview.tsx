import { Activity, Heart, TrendingUp } from "lucide-react"

import { GoodToKnow, MeasureList } from "../b01/parts"
import { FlowPage } from "./parts"

export const title = "Heart overview"

// Figma 915:634: Heart, last night and today: resting heart rate 58 bpm,
// walking average 96 bpm, hourly heart rate mean 72, and a Good to know note.
// (The frame is dimmed in the app map, marking a gap; it is built at full strength.)

export default function HeartOverview() {
  return (
    <FlowPage title="Heart" lead="Last night and today">
      <MeasureList
        rows={[
          { icon: <Heart />, title: "Resting heart rate", meta: "58 bpm" },
          { icon: <Activity />, title: "Walking average", meta: "96 bpm" },
          { icon: <TrendingUp />, title: "Hourly heart rate", meta: "Mean 72" },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </FlowPage>
  )
}
