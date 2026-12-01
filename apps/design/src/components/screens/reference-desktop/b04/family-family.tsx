import { UserIcon, UsersIcon } from "lucide-react"

import { DesktopRefPage, RefAction, RowsCard } from "./parts"

export const title = "Family / Family"

// Figma 903:12476: Family on desktop, the people you look after with an Invite someone action and the floating navigation.
export default function FamilyFamily() {
  return (
    <DesktopRefPage title="Family" lead="People you look after" dock="people">
      <RowsCard
        rows={[
          { Icon: UsersIcon, title: "Mum", meta: "Shared" },
          { Icon: UsersIcon, title: "Dad", meta: "Shared" },
          { Icon: UserIcon, title: "Aarav", meta: "Child" },
        ]}
      />
      <RefAction>Invite someone</RefAction>
    </DesktopRefPage>
  )
}
