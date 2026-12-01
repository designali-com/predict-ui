import { Heart } from "lucide-react"

import { TodayScreen, TodayState } from "./parts"

export const title = "Welcome back (after 9 days)"

// Figma 917:3547: Today after nine days away: a lavender heart, "Welcome back",
// "It has been 9 days. Your history is safe.", See today and Remind me later.

export default function WelcomeBackAfter9Days() {
  return (
    <TodayScreen header="back">
      <TodayState
        icon={<Heart className="size-[52px] fill-current" strokeWidth={1.5} />}
        title="Welcome back"
        text="It has been 9 days. Your history is safe."
        primary="See today"
        secondary="Remind me later"
      />
    </TodayScreen>
  )
}
