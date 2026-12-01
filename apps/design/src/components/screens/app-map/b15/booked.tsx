import { CalendarDays } from "lucide-react"

import { PromptPage } from "../b10/parts"

export const title = "Booked"

// Figma 915:6072: a calendar in a lavender disc, "You are booked" for
// Thu, 28 Nov at 10:30 am, Add to calendar and Done.

export default function Booked() {
  return (
    <PromptPage
      icon={<CalendarDays strokeWidth={1.5} />}
      title="You are booked"
      text="Thu, 28 Nov at 10:30 am."
      primary="Add to calendar"
      secondary="Done"
    />
  )
}
