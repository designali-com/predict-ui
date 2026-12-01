import { UserIcon } from "lucide-react"

import { DesktopRefPage, RefAction, RowsCard } from "./parts"

export const title = "Care and You / Care team"

// Figma 903:13115: Care team on desktop, your doctors with a Book a visit action and the floating navigation.
export default function CareAndYouCareTeam() {
  return (
    <DesktopRefPage title="Care team" lead="Your doctors" dock="people">
      <RowsCard
        rows={[
          { Icon: UserIcon, title: "Dr. Mehta", meta: "Physician" },
          { Icon: UserIcon, title: "Dr. Rao", meta: "Nutrition" },
        ]}
      />
      <RefAction>Book a visit</RefAction>
    </DesktopRefPage>
  )
}
