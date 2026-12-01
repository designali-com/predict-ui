import { ArrowUpRight } from "lucide-react"

import { Screen } from "../../screen"
import { AgeChips, DailyBriefCard, QuickLogDock, SavedToast, TodayHero } from "./parts"

export const title = "Saved offline"

// Figma 1096:7481: Today, the daily brief with a toast: Lunch saved on this phone, sends when back online.
export default function SavedOffline() {
  return (
    <Screen>
      <TodayHero />
      <AgeChips top={358} />
      <DailyBriefCard arrow={<ArrowUpRight className="size-6" strokeWidth={1.2} aria-label="Open the daily brief" />} />
      <SavedToast title="Lunch saved on this phone" description="Sends when you are back online" top={706} />
      <QuickLogDock logOpen />
    </Screen>
  )
}
