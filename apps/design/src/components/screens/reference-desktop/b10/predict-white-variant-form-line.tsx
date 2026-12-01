import { DesktopPage, GoodToKnow, RingCard } from "./parts"

export const title = "Predict White / Variant: Form line"

// Figma 903:16708: variant A of the Form line on desktop, a Form ring at 76 marked Steady, with the dock.
export default function PredictWhiteVariantFormLine() {
  return (
    <DesktopPage
      title="Form, line"
      lead="Variant A"
      aside={<GoodToKnow>Placeholder values for design review.</GoodToKnow>}
      dock="today"
    >
      <RingCard value="76" label="Form" progress={0.76} status="Steady" />
    </DesktopPage>
  )
}
