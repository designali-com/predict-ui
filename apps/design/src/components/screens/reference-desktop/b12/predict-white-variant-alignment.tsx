import { DesktopPage, GoodToKnow, PLACEHOLDER_VALUES, RingCard } from "./parts"

export const title = "Predict White / Variant: Alignment"

// Figma 903:17048: "Form, alignment" (Variant F), a 76 Form ring marked Steady, a Good to know note and the floating dock.
export default function PredictWhiteVariantAlignment() {
  return (
    <DesktopPage title="Form, alignment" lead="Variant F" dock="today" aside={<GoodToKnow>{PLACEHOLDER_VALUES}</GoodToKnow>}>
      <RingCard value={76} label="Form" progress={0.76} status="Steady" />
    </DesktopPage>
  )
}
