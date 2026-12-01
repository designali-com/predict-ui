import { Check } from "lucide-react"

import { TodayPage, TopCard, TopCardHeader, TopCardText } from "./parts"

export const title = "Synced"

// Figma 1111:13111: Today right after a sync: "Last night is in", the brief and the
// daily score are up to date.

export default function Synced() {
  return (
    <TodayPage bodyTop={380}>
      <TopCard role="status">
        <TopCardHeader icon={<Check strokeWidth={2} />}>Last night is in</TopCardHeader>
        <TopCardText>Your brief and daily score are up to date.</TopCardText>
      </TopCard>
    </TodayPage>
  )
}
