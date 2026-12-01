import { Shield } from "lucide-react"

import { CenterNotice, PhonePage, WeekDial } from "./parts"

export const title = "iPhone 18 Pro - 200"

// Figma 903:1263: Recovery mode is on. "We have lightened today's targets."
// with Back to Today, under the week dial.
export default function IPhone18Pro200() {
  return (
    <PhonePage dock="today" backdrop="glow">
      <WeekDial />
      <CenterNotice
        icon={<Shield className="size-[52px] fill-current" strokeWidth={1.5} />}
        title="Recovery mode is on"
        description="We have lightened today's targets."
        primary="Back to Today"
      />
    </PhonePage>
  )
}
