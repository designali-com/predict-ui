import { ArrowUpRight } from "lucide-react"

import { Screen } from "../../screen"
import { AgeChips, DailyBriefCard, QuickLogDock, SavedToast, TodayHero } from "./parts"

export const title = "Mood saved"

// Figma 1096:7259: Today, the daily brief with a toast: Mood saved, Good, kept beside last night’s sleep.
export default function MoodSaved() {
  return (
    <Screen>
      <TodayHero />
      <AgeChips top={358} />
      <DailyBriefCard arrow={<ArrowUpRight className="size-6" strokeWidth={1.2} aria-label="Open the daily brief" />} />
      <SavedToast title="Mood saved, Good" description="Kept beside last night’s sleep" top={704} />
      <QuickLogDock logOpen />
    </Screen>
  )
}
