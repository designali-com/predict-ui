import { Watch } from "lucide-react"

import { PromptPage } from "./parts"

export const title = "Quick log / Notification: offline"

// Figma 903:5595: a watch in a lavender disc, "Saved offline", it syncs when
// you are back, Open and Dismiss.
export default function QuickLogNotificationOffline() {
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
