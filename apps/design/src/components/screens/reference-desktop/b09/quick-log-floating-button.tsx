import { PlusIcon } from "lucide-react"

import { DesktopPage, NoticeHero } from "./parts"

export const title = "Quick log / Floating button"

// Figma 903:15451: tip for the floating plus. A plus disc, "One tap opens Quick log.", and "Got it".
export default function QuickLogFloatingButton() {
  return (
    <DesktopPage>
      <NoticeHero
        icon={<PlusIcon strokeWidth={1} className="size-[72px]!" />}
        title="Tap the plus"
        text="One tap opens Quick log."
        primary="Got it"
      />
    </DesktopPage>
  )
}
