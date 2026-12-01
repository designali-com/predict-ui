import { GoodToKnow, RingCard, WhitePage } from "./parts"

export const title = "Predict White / Variant: Form dots"

// Figma 903:6239: "Form, dots" (Variant B): the Form ring at 76 with Steady, a
// note, and the five-icon dock with Home selected.
export default function PredictWhiteVariantFormDots() {
  return (
    <WhitePage title="Form, dots" lead="Variant B" back={false} dock="home">
      <RingCard label="Form" status="Steady" />
      <GoodToKnow>Placeholder values for design review.</GoodToKnow>
    </WhitePage>
  )
}
