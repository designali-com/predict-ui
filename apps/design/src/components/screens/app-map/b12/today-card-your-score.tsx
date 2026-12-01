import { GaugeCard, TodayPage } from "./parts"

export const title = "Today card: Your score"

// Figma 917:2382: the score card open on Today. "Your score", in range, the
// violet ring at 76 out of 100 and an "In Range" tag.
export default function TodayCardYourScore() {
  return (
    <TodayPage body={false}>
      <GaugeCard title="Your score" lead="In range" value={76} label="out of 100" tag="In Range" />
    </TodayPage>
  )
}
