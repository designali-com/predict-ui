import { ReadingPage } from "./parts"

export const title = "Skin temperature deviation"

// Figma 915:3423: skin deviation +0.2 C in the usual range, its 14-day line,
// Low -0.3, Average +0.2, High +0.6.

export default function SkinTemperatureDeviation() {
  return (
    <ReadingPage
      title="Skin deviation"
      value="+0.2"
      unit="C"
      ys={[81.2, 52.6, 91.8, 8, 91.8, 21.8, 72.7, 10.1, 79.1, 112, 54.7, 10.1, 50.4, 85.5]}
      low="-0.3"
      average="+0.2"
      high="+0.6"
    />
  )
}
