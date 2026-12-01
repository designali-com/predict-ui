import { ArrowUpRight } from "lucide-react"

import { Screen } from "../../screen"
import { AgeChips, DailyBriefCard, QuickLogDock, SavedToast, TodayHero } from "./parts"

export const title = "Undone"

// Figma 1096:8114: Today, the daily brief after Undo: Lunch removed, 28 of 110 g today, with Put back.
export default function Undone() {
  return (
    <Screen>
      <TodayHero />
      <AgeChips top={358} />
      <DailyBriefCard arrow={<ArrowUpRight className="size-6" strokeWidth={1.2} aria-label="Open the daily brief" />} />
      <SavedToast title="Lunch removed" description="28 of 110 g today" actions={["Put back"]} top={704} />
      <QuickLogDock logOpen />
    </Screen>
  )
}
