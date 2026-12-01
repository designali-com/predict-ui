import { ReadingPage } from "./parts"

export const title = "Overnight SpO2"

// Figma 915:2974: Overnight SpO2 from the wearable, 96 %, in your usual range.
// The 14-night line, then Low 93, Average 96, High 98.

export default function OvernightSpo2() {
  return (
    <ReadingPage
      title="Overnight SpO2"
      value="96"
      unit="%"
      ys={[38.1, 109.3, 15.3, 24.4, 112, 73.7, 94.7, 88.3, 72.8, 8, 93.8, 8.9, 70.9, 26.2]}
      low="93"
      average="96"
      high="98"
    />
  )
}
