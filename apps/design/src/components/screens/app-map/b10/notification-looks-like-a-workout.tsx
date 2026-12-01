import { Activity } from "lucide-react"

import { PromptPage } from "./parts"

export const title = "Notification: looks like a workout"

// Figma 915:1651: a detected workout: "Looks like a workout", log your 30 min
// walk, Open and Dismiss.

export default function NotificationLooksLikeAWorkout() {
  return (
    <PromptPage
      top={200}
      icon={<Activity strokeWidth={1.5} />}
      title="Looks like a workout"
      text="Log your 30 min walk?"
      primary="Open"
      secondary="Dismiss"
    />
  )
}
