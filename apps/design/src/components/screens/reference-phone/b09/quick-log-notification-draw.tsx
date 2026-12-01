import { Droplet } from "lucide-react"

import { PromptPage } from "./parts"

export const title = "Quick log / Notification: draw"

// Figma 903:5582: the blood draw reminder: a drop in a lavender disc, "Blood
// draw tomorrow", fast from 10 pm, Open and Dismiss.
export default function QuickLogNotificationDraw() {
  return (
    <PromptPage
      top={200}
      icon={<Droplet strokeWidth={1.5} />}
      title="Blood draw tomorrow"
      text="Fast from 10 pm."
      primary="Open"
      secondary="Dismiss"
    />
  )
}
