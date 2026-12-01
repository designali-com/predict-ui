import { ActivityIcon, DropletIcon, UtensilsIcon } from "lucide-react"

import { DesktopPage, GoodToKnow, RowsCard, SplitLayout } from "./parts"

export const title = "Quick log / Chat day"

// Figma 903:14393: "Today's log", four entries: breakfast, lunch, a run and water.
export default function QuickLogChatDay() {
  return (
    <DesktopPage>
      <SplitLayout
        title="Today's log"
        lead="4 entries"
        side={<GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>}
      >
        <RowsCard
          label="Today's log"
          rows={[
            { icon: <UtensilsIcon />, title: "Breakfast", meta: "8:10" },
            { icon: <UtensilsIcon />, title: "Lunch", meta: "13:20" },
            { icon: <ActivityIcon />, title: "Run", meta: "18:00" },
            { icon: <DropletIcon />, title: "Water", meta: "6 glasses" },
          ]}
        />
      </SplitLayout>
    </DesktopPage>
  )
}
