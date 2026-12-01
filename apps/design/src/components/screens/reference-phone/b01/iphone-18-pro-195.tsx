import { RingCardScreen } from "./parts"

export const title = "iPhone 18 Pro - 195"

// Figma 903:1706: the Your streak card open over Today. 12 days in a row with a
// synced night on a violet ring, and a Keep Going pill.
export default function IPhone18Pro195() {
  return (
    <RingCardScreen
      title="Your streak"
      line="Days in a row with a synced night."
      fraction={0.76}
      value="12"
      caption="days"
      pill="Keep Going"
      label="Your streak: 12 days in a row"
    />
  )
}
