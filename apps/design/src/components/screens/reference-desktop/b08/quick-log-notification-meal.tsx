import { Utensils } from "lucide-react"

import { Actions, NoticePage } from "./parts"

export const title = "Quick log / Notification: meal"

// Figma 903:15148: a meal nudge on desktop, "Log your lunch?" with Open and Dismiss.
export default function QuickLogNotificationMeal() {
  return (
    <NoticePage
      icon={<Utensils />}
      title="Log your lunch?"
      text="Tap to add it."
      actions={<Actions primary="Open" secondary="Dismiss" />}
    />
  )
}
