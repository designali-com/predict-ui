import { RingCardScreen } from "./parts"

export const title = "iPhone 18 Pro - 193"

// Figma 903:1090: the Your score card open over Today. In range, 76 out of 100
// on a violet ring, and an In Range pill.
export default function IPhone18Pro193() {
  return (
    <RingCardScreen
      title="Your score"
      line="In range"
      fraction={0.76}
      value="76"
      caption="out of 100"
      pill="In Range"
      label="Your score: 76 out of 100, in range"
    />
  )
}
