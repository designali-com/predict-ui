import { Clock3, Watch } from "lucide-react"

import { CenterNotice, PhonePage, WeekDial } from "./parts"

export const title = "iPhone 18 Pro - 202"

// Figma 903:1414: Data is a day old. "Your watch has not synced since
// yesterday." with Sync now and Open sources.
export default function IPhone18Pro202() {
  return (
    <PhonePage dock="today" backdrop="glow">
      <WeekDial />
      <CenterNotice
        icon={
          <span className="relative flex size-[66px] items-center justify-center">
            <Watch className="size-[66px] text-foreground" strokeWidth={1.2} />
            <span className="absolute flex size-10 items-center justify-center rounded-full bg-brand text-white">
              <Clock3 className="size-5" strokeWidth={2.2} />
            </span>
          </span>
        }
        title="Data is a day old"
        description="Your watch has not synced since yesterday."
        primary="Sync now"
        secondary="Open sources"
      />
    </PhonePage>
  )
}
