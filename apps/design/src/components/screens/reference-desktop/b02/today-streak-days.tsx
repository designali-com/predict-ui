"use client"

import { BellIcon, CheckIcon } from "lucide-react"

import { DesktopPage, GoodToKnow, RowsCard, SplitLayout } from "./parts"

export const title = "Today / Streak days"

const DAYS = [
  { day: "Mon", synced: true },
  { day: "Tue", synced: true },
  { day: "Wed", synced: true },
  { day: "Thu", synced: true },
  { day: "Fri", synced: false },
  { day: "Sat", synced: true },
]

// Figma 903:10684: the last 14 days of wearable syncs on desktop. One row per day, synced or missed, and a note.
export default function TodayStreakDays() {
  return (
    <DesktopPage>
      <SplitLayout
        title="Streak days"
        lead="Last 14 days"
        side={<GoodToKnow>Placeholder content for design review. Values are examples.</GoodToKnow>}
      >
        <RowsCard
          label="Days"
          rows={DAYS.map(({ day, synced }) => ({
            icon: synced ? <CheckIcon /> : <BellIcon />,
            title: day,
            meta: synced ? "Synced" : "Missed",
          }))}
        />
      </SplitLayout>
    </DesktopPage>
  )
}
