import { UserIcon } from "lucide-react"

import { GoodToKnow, MeasureList, WhitePage } from "./parts"

export const title = "Access log"

// Figma 915:6297: You > Access log, who saw your data. Dr. Mehta today and
// Dr. Rao on Monday, each row opening the visit.

export default function AccessLog() {
  return (
    <WhitePage title="Access log" lead="Who saw your data">
      <MeasureList
        rows={[
          { icon: <UserIcon />, title: "Dr. Mehta", meta: "Today" },
          { icon: <UserIcon />, title: "Dr. Rao", meta: "Mon" },
        ]}
      />
      <GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>
    </WhitePage>
  )
}
