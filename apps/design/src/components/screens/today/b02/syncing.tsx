import { Watch } from "lucide-react"

import { TodayPage, TopCard, TopCardHeader, TopCardText } from "./parts"

export const title = "Syncing"

// Figma 1111:12997: Today while the watch syncs: the card says Today stays usable and
// shows how far the sync has come.

export default function Syncing() {
  return (
    <TodayPage bodyTop={420}>
      <TopCard>
        <TopCardHeader icon={<Watch strokeWidth={1.5} />}>Syncing your watch</TopCardHeader>
        <TopCardText>You can keep using Today.</TopCardText>
        <div
          role="progressbar"
          aria-label="Sync progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={50}
          className="h-[22px] w-full overflow-hidden rounded-full bg-lavender dark:bg-white/10"
        >
          <div className="h-full w-1/2 rounded-full bg-brand transition-[width] duration-500" />
        </div>
      </TopCard>
    </TodayPage>
  )
}
