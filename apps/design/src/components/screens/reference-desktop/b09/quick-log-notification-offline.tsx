import { CloudOffIcon } from "lucide-react"

import { DesktopPage, NoticeHero } from "./parts"

export const title = "Quick log / Notification: offline"

// Figma 903:15332: a log saved while offline. An offline disc, "We will sync when you are back.", Open and Dismiss.
export default function QuickLogNotificationOffline() {
  return (
    <DesktopPage>
      <NoticeHero
        icon={<CloudOffIcon strokeWidth={1.25} />}
        title="Saved offline"
        text="We will sync when you are back."
        primary="Open"
        secondary="Dismiss"
      />
    </DesktopPage>
  )
}
