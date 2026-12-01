import { Activity, Droplet, Utensils } from "lucide-react"

import { GoodToKnow, MeasureList } from "../b01/parts"
import { FlowPage } from "../b04/parts"

export const title = "Today's log (chat day)"

// Figma 915:1489: Today's log, 4 entries: breakfast 8:10, lunch 13:20, run
// 18:00, water 6 glasses, then "Good to know".

export default function TodaysLogChatDay() {
  return (
    <FlowPage title="Today's log" lead="4 entries">
      <MeasureList
        rows={[
          { icon: <Utensils />, title: "Breakfast", meta: "8:10" },
          { icon: <Utensils />, title: "Lunch", meta: "13:20" },
          { icon: <Activity />, title: "Run", meta: "18:00" },
          { icon: <Droplet />, title: "Water", meta: "6 glasses" },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </FlowPage>
  )
}
