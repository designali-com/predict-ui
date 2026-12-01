import { DropletIcon } from "lucide-react"

import { DesktopPage, NoticeHero } from "./parts"

export const title = "Quick log / Notification: draw"

// Figma 903:15286: notification for a blood draw tomorrow. A droplet disc, "Fast from 10 pm.", Open and Dismiss.
export default function QuickLogNotificationDraw() {
  return (
    <DesktopPage>
      <NoticeHero
        icon={<DropletIcon strokeWidth={1.25} />}
        title="Blood draw tomorrow"
        text="Fast from 10 pm."
        primary="Open"
        secondary="Dismiss"
      />
    </DesktopPage>
  )
}
