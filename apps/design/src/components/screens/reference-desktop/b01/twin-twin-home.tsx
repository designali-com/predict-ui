import { DesktopPage, GoodToKnow, RingCard } from "./parts"

export const title = "Twin / Twin home"

// Figma 903:11120: desktop Twin home, biological age 34 ("2 yrs younger") in a ring, with the dock on Body.
export default function TwinTwinHome() {
  return (
    <DesktopPage title="Your Twin" lead="A live picture of your body." dock="body" aside={<GoodToKnow />}>
      <RingCard value="34" label="biological age" progress={0.71} status="2 yrs younger" />
    </DesktopPage>
  )
}
