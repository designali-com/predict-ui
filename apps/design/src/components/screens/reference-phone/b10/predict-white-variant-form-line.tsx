import { GoodToKnow, RingCard, WhitePage } from "./parts"

export const title = "Predict White / Variant: Form line"

// Figma 903:6204: "Form, line" (Variant A): the Form ring at 76 with Steady, a
// note, and the five-icon dock with Home selected.
export default function PredictWhiteVariantFormLine() {
  return (
    <WhitePage title="Form, line" lead="Variant A" back={false} dock="home">
      <RingCard label="Form" status="Steady" />
      <GoodToKnow>Placeholder values for design review.</GoodToKnow>
    </WhitePage>
  )
}
