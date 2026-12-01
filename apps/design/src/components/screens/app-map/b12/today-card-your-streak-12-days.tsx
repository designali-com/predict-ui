import { GaugeCard, TodayPage } from "./parts"

export const title = "Today card: Your streak (12 days)"

// Figma 917:2463: the streak card open on Today. "Your streak", days in a row
// with a synced night, the ring at 12 days and a "Keep Going" tag.
export default function TodayCardYourStreak12Days() {
  return (
    <TodayPage body={false}>
      <GaugeCard title="Your streak" lead="Days in a row with a synced night." value={12} label="days" tag="Keep Going" />
    </TodayPage>
  )
}
