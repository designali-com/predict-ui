import { DesktopPage, GoodToKnow, PLACEHOLDER_VALUES, RingCard } from "./parts"

export const title = "Predict White / Variant: Vessels"

// Figma 903:17116: "Form, vessels" (Variant G), a 76 Form ring marked Steady, a Good to know note and the floating dock.
export default function PredictWhiteVariantVessels() {
  return (
    <DesktopPage title="Form, vessels" lead="Variant G" dock="today" aside={<GoodToKnow>{PLACEHOLDER_VALUES}</GoodToKnow>}>
      <RingCard value={76} label="Form" progress={0.76} status="Steady" />
    </DesktopPage>
  )
}
