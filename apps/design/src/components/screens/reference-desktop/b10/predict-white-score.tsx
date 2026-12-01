import { DesktopPage, GoodToKnow, RingCard } from "./parts"

export const title = "Predict White / Score"

// Figma 903:16656: today's score on desktop, a ring at 76 out of 100 marked In range.
export default function PredictWhiteScore() {
  return (
    <DesktopPage title="Your score" lead="Today" aside={<GoodToKnow>Placeholder values for design review.</GoodToKnow>}>
      <RingCard value="76" label="out of 100" progress={0.76} status="In range" />
    </DesktopPage>
  )
}
