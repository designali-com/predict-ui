import { Heart } from "lucide-react"

import { DesktopPage, NoticeBlock } from "./parts"

export const title = "Today / Win-back"

// Figma 903:11002: welcome back after 9 days away, history kept, See today or Remind me later.
export default function TodayWinBack() {
  return (
    <DesktopPage>
      <NoticeBlock
        icon={<Heart strokeWidth={1.25} />}
        title="Welcome back"
        text="It has been 9 days. Your history is safe."
        primary="See today"
        secondary="Remind me later"
      />
    </DesktopPage>
  )
}
