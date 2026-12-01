import { Watch } from "lucide-react"

import { DesktopPage, NoticeBlock } from "./parts"

export const title = "Today / Stale data"

// Figma 903:10891: the watch has not synced since yesterday, with Sync now and Open sources.
export default function TodayStaleData() {
  return (
    <DesktopPage>
      <NoticeBlock
        icon={<Watch strokeWidth={1.25} />}
        title="Data is a day old"
        text="Your watch has not synced since yesterday."
        primary="Sync now"
        secondary="Open sources"
      />
    </DesktopPage>
  )
}
