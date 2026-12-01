import { Droplet } from "lucide-react"

import { PromptPage } from "./parts"

export const title = "Notification: blood draw tomorrow"

// Figma 915:1671: the blood draw reminder: "Blood draw tomorrow", fast from
// 10 pm, Open and Dismiss.

export default function NotificationBloodDrawTomorrow() {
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
