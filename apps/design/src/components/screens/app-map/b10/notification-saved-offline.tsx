import { Watch } from "lucide-react"

import { PromptPage } from "./parts"

export const title = "Notification: saved offline"

// Figma 915:1691: a watch in a lavender disc, "Saved offline", it syncs when
// you are back, Open and Dismiss.

export default function NotificationSavedOffline() {
  return (
    <PromptPage
      top={200}
      icon={<Watch strokeWidth={1.5} />}
      title="Saved offline"
      text="We will sync when you are back."
      primary="Open"
      secondary="Dismiss"
    />
  )
}
