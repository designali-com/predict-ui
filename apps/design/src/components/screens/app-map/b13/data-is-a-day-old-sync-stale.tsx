import { Watch } from "lucide-react"

import { TodayScreen, TodayState } from "./parts"

export const title = "Data is a day old (sync stale)"

// Figma 917:3636: Today when the watch has not synced since yesterday: the watch
// icon, "Data is a day old", Sync now and Open sources.

export default function DataIsADayOldSyncStale() {
  return (
    <TodayScreen header="back">
      <TodayState
        icon={<Watch className="size-[60px]" strokeWidth={1.5} />}
        title="Data is a day old"
        text="Your watch has not synced since yesterday."
        primary="Sync now"
        secondary="Open sources"
        width={292}
      />
    </TodayScreen>
  )
}
