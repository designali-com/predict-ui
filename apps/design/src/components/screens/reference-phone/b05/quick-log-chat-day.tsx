import { ActivityIcon, DropletIcon, UtensilsIcon } from "lucide-react"

import { GoodToKnow, MeasureList, WhitePage } from "./parts"

export const title = "Quick log / Chat day"

// Figma 903:5197: today's log, 4 entries: breakfast at 8:10, lunch at 13:20,
// a run at 18:00 and 6 glasses of water, each opening its entry.
const icon = { className: "size-5", strokeWidth: 1.5 }

export default function QuickLogChatDay() {
  return (
    <WhitePage title="Today's log" lead="4 entries">
      <MeasureList
        rows={[
          { icon: <UtensilsIcon {...icon} />, title: "Breakfast", meta: "8:10" },
          { icon: <UtensilsIcon {...icon} />, title: "Lunch", meta: "13:20" },
          { icon: <ActivityIcon {...icon} />, title: "Run", meta: "18:00" },
          { icon: <DropletIcon {...icon} />, title: "Water", meta: "6 glasses" },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </WhitePage>
  )
}
