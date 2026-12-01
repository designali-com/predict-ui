import { DesktopPage, GoodToKnow, RingCard } from "./parts"

export const title = "Today / Streak"

// Figma 903:10632: desktop streak, 12 days in a row with a synced night ("Keep going").
export default function TodayStreak() {
  return (
    <DesktopPage
      title="Your streak"
      lead="Days in a row with a synced night."
      aside={<GoodToKnow>A streak counts nights with enough data.</GoodToKnow>}
    >
      <RingCard value="12" label="days" progress={0.6} status="Keep going" />
    </DesktopPage>
  )
}
