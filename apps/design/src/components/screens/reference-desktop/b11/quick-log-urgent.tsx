import { Shield } from "lucide-react"

import { Actions, NoticePage } from "./parts"

export const title = "Quick log / Urgent"

// Figma 903:15843: an urgent log on desktop, "This may need care now", call emergency services for chest pain or trouble breathing.
export default function QuickLogUrgent() {
  return (
    <NoticePage
      icon={<Shield />}
      title="This may need care now"
      text="If you have chest pain or trouble breathing, call emergency services."
      spacer={60}
      actions={<Actions primary="Call emergency" secondary="Not urgent" />}
    />
  )
}
