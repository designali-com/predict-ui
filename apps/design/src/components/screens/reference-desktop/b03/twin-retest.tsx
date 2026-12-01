import { Droplet } from "lucide-react"

import { DesktopPage, NoticeBlock } from "./parts"

export const title = "Twin / Retest"

// Figma 903:11724: the last blood test was 6 months ago, Book a test or Remind me.
export default function TwinRetest() {
  return (
    <DesktopPage>
      <NoticeBlock
        icon={<Droplet strokeWidth={1.25} />}
        title="Time for a retest"
        text="Your last blood test was 6 months ago."
        primary="Book a test"
        secondary="Remind me"
      />
    </DesktopPage>
  )
}
