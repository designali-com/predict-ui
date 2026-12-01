import { GoodToKnow, RingCard, WhitePage } from "./parts"

export const title = "Predict White / Score"

// Figma 903:6182: "Your score" for today. The ring at 76 out of 100, In range,
// and a note.
export default function PredictWhiteScore() {
  return (
    <WhitePage title="Your score" lead="Today">
      <RingCard label="out of 100" status="In range" />
      <GoodToKnow>Placeholder values for design review.</GoodToKnow>
    </WhitePage>
  )
}
