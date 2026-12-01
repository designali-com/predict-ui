import { Heart } from "lucide-react"

import { CenterNotice, PhonePage, WeekDial } from "./parts"

export const title = "iPhone 18 Pro - 201"

// Figma 903:1338: Welcome back. "It has been 9 days. Your history is safe."
// with See today and Remind me later.
export default function IPhone18Pro201() {
  return (
    <PhonePage dock="today" backdrop="glow">
      <WeekDial />
      <CenterNotice
        icon={<Heart className="size-[52px] fill-current" strokeWidth={1.5} />}
        title="Welcome back"
        description="It has been 9 days. Your history is safe."
        primary="See today"
        secondary="Remind me later"
      />
    </PhonePage>
  )
}
