import { Activity } from "lucide-react"

import { Dimmed, GoodToKnow, MeasureList, WhitePage } from "./parts"

export const title = "Activity overview"

// Figma 915:4559: Activity, last night and today: steps 8,420, distance 6.1 km,
// active energy 420 kcal, exercise minutes 34 min. Figma shows the frame at 40%.
const ROWS = [
  { title: "Steps", meta: "8,420" },
  { title: "Distance", meta: "6.1 km" },
  { title: "Active energy", meta: "420 kcal" },
  { title: "Exercise minutes", meta: "34 min" },
].map((row) => ({ ...row, icon: <Activity strokeWidth={2} /> }))

export default function ActivityOverview() {
  return (
    <Dimmed>
      <WhitePage title="Activity" lead="Last night and today">
        <MeasureList rows={ROWS} />
        <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
      </WhitePage>
    </Dimmed>
  )
}
