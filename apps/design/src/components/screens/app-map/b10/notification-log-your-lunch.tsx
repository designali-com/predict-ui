import { Utensils } from "lucide-react"

import { PromptPage } from "./parts"

export const title = "Notification: log your lunch"

// Figma 915:1611: the meal nudge opened: "Log your lunch?", Open and Dismiss.

export default function NotificationLogYourLunch() {
  return (
    <PromptPage
      top={200}
      icon={<Utensils strokeWidth={1.5} />}
      title="Log your lunch?"
      text="Tap to add it."
      primary="Open"
      secondary="Dismiss"
    />
  )
}
