import { UserRound } from "lucide-react"

import { DesktopShell, ListCard, PageHeading, TwoColumn } from "./parts"

export const title = "Care and You / Access log"

// Figma 903:13712: who saw your data (Dr. Mehta today, Dr. Rao on Monday).
export default function CareAndYouAccessLog() {
  return (
    <DesktopShell>
      <PageHeading title="Access log" lead="Who saw your data" />
      <TwoColumn>
        <ListCard
          items={[
            { icon: <UserRound />, title: "Dr. Mehta", meta: "Today" },
            { icon: <UserRound />, title: "Dr. Rao", meta: "Mon" },
          ]}
        />
      </TwoColumn>
    </DesktopShell>
  )
}
