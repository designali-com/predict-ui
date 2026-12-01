import { User } from "lucide-react"

import { FamilyPage, RowsCard } from "./parts"

export const title = "iPhone 18 Pro - 208"

// Figma 927:2100: Access log on Twin ("Who saw your data"): Dr. Mehta today and
// Dr. Rao on Monday, each opening its entry. Back header and the dock with the menu open.
export default function IPhone18Pro208() {
  return (
    <FamilyPage>
      <RowsCard
        title="Access log"
        detail="Who saw your data"
        rows={[
          { title: "Dr. Mehta", meta: "Today", Icon: User },
          { title: "Dr. Rao", meta: "Mon", Icon: User },
        ]}
      />
    </FamilyPage>
  )
}
