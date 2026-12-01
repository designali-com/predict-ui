import { Moon } from "lucide-react"

import { DesktopPage, GoodToKnow, RowsCard, rowIcon } from "./parts"

export const title = "Wearable: Sleep / Sleep overview"

const icon = rowIcon(Moon)

// Figma 903:19154: desktop sleep overview, time asleep, sleep stages and sleep efficiency rows, and a Good to know card.
export default function WearableSleepSleepOverview() {
  return (
    <DesktopPage title="Sleep" lead="Last night and today" aside={<GoodToKnow />}>
      <RowsCard
        rows={[
          { icon, title: "Time asleep", meta: "7 h 12 m" },
          { icon, title: "Sleep stages", meta: "4 stages" },
          { icon, title: "Sleep efficiency", meta: "91 %" },
        ]}
      />
    </DesktopPage>
  )
}
