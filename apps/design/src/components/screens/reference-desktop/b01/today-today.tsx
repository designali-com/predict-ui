import { DesktopPage, GoodToKnow, RingCard } from "./parts"

export const title = "Today / Today"

// Figma 903:10441: desktop Today, the 76 form score ring ("Steady"), a Good to know note and the dock on Today.
export default function TodayToday() {
  return (
    <DesktopPage
      title="Today"
      lead="Good morning, Shivam"
      dock="today"
      aside={<GoodToKnow>Your sleep and HRV are close to your usual range.</GoodToKnow>}
    >
      <RingCard value="76" label="Form score" progress={0.76} status="Steady" />
    </DesktopPage>
  )
}
