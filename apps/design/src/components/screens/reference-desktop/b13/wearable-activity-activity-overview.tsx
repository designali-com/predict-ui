import { Activity } from "lucide-react"

import { DesktopPage, GoodToKnow, RowsCard, rowIcon } from "./parts"

export const title = "Wearable: Activity / Activity overview"

const icon = rowIcon(Activity)

// Figma 903:19737: desktop activity overview, steps, distance, active energy and exercise minutes rows, and a Good to know card.
export default function WearableActivityActivityOverview() {
  return (
    <DesktopPage title="Activity" lead="Last night and today" aside={<GoodToKnow />}>
      <RowsCard
        rows={[
          { icon, title: "Steps", meta: "8,420" },
          { icon, title: "Distance", meta: "6.1 km" },
          { icon, title: "Active energy", meta: "420 kcal" },
          { icon, title: "Exercise minutes", meta: "34 min" },
        ]}
      />
    </DesktopPage>
  )
}
