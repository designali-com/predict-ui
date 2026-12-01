import { DesktopDock, DesktopPage, GoodToKnow, PLACEHOLDER_VALUES, RingCard, WideLayout } from "./parts"

export const title = "Predict White / Home: learning (nights 1 to 14)"

// Figma 903:16459: Home while Predict learns your normal. A ring at 6 of 14 nights, "Collecting", a note and the dock on Today.
export default function PredictWhiteHomeLearningNights1To14() {
  return (
    <DesktopPage>
      <WideLayout title="Home" lead="Learning your normal" side={<GoodToKnow>{PLACEHOLDER_VALUES}</GoodToKnow>}>
        <RingCard value={6} max={14} caption="of 14 nights" status="Collecting" />
      </WideLayout>
      <DesktopDock active="today" />
    </DesktopPage>
  )
}
