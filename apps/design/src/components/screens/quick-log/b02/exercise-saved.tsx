import { ArrowUpRight } from "lucide-react"

import { Screen } from "../../screen"
import { AgeChips, DailyBriefCard, QuickLogDock, SavedToast, TodayHero } from "./parts"

export const title = "Exercise saved"

// Figma 1096:7158: Today, the daily brief with a toast: Strength saved, 45 min added to today.
export default function ExerciseSaved() {
  return (
    <Screen>
      <TodayHero />
      <AgeChips top={358} />
      <DailyBriefCard arrow={<ArrowUpRight className="size-6" strokeWidth={1.2} aria-label="Open the daily brief" />} />
      <SavedToast title="Strength saved" description="45 min added to today" top={705} />
      <QuickLogDock logOpen />
    </Screen>
  )
}
