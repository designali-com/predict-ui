import { Utensils } from "lucide-react"

import { Actions, NoticePage } from "./parts"

export const title = "Quick log / First run"

// Figma 903:15889: Quick log the first time on desktop, "Log your first meal", try saying what you ate, Start or Later.
export default function QuickLogFirstRun() {
  return (
    <NoticePage
      icon={<Utensils />}
      title="Log your first meal"
      text="Try saying what you ate."
      spacer={60}
      actions={<Actions primary="Start" secondary="Later" />}
    />
  )
}
