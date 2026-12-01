import { DesktopDock, DesktopPage, GoodToKnow, PLACEHOLDER_VALUES, RingCard, WideLayout } from "./parts"

export const title = "Predict White / Home: wearable ready"

// Figma 903:16527: Home once the wearable is connected. Form 76 in a ring, "Ready", a note and the dock on Today.
export default function PredictWhiteHomeWearableReady() {
  return (
    <DesktopPage>
      <WideLayout title="Home" lead="Wearable connected" side={<GoodToKnow>{PLACEHOLDER_VALUES}</GoodToKnow>}>
        <RingCard value={76} max={100} caption="Form" status="Ready" />
      </WideLayout>
      <DesktopDock active="today" />
    </DesktopPage>
  )
}
