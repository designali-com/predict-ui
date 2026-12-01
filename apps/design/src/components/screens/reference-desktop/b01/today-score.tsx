import { DesktopPage, GoodToKnow, RingCard } from "./parts"

export const title = "Today / Score"

// Figma 903:10509: desktop score detail, 76 out of 100 ("In range") and what the score is built from.
export default function TodayScore() {
  return (
    <DesktopPage
      title="Your score"
      lead="How today compares with your normal."
      aside={<GoodToKnow>Built from sleep, HRV, resting heart rate and activity.</GoodToKnow>}
    >
      <RingCard value="76" label="out of 100" progress={0.76} status="In range" />
    </DesktopPage>
  )
}
