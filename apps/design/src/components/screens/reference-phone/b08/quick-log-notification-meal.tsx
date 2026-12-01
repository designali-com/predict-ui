import { Utensils } from "lucide-react"

import { PromptPage } from "./parts"

export const title = "Quick log / Notification: meal"

// Figma 903:5543: the meal nudge opened. A fork and knife in a lavender disc, "Log your lunch?", Open and Dismiss.
export default function QuickLogNotificationMeal() {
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
