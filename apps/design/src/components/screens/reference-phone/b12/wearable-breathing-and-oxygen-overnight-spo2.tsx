import { ReadingPage } from "./parts"

export const title = "Wearable: Breathing and oxygen / Overnight SpO2"

// Figma 903:7192: Overnight SpO2, 96 % in your usual range, the last 14 nights
// as a line, then Low 93, Average 96, High 98.
export default function WearableBreathingAndOxygenOvernightSpo2() {
  return (
    <ReadingPage
      title="Overnight SpO2"
      value="96"
      unit="%"
      points={[38.1, 109.3, 15.3, 24.4, 112, 73.7, 94.7, 88.3, 72.8, 8, 93.8, 8.9, 70.9, 26.2]}
      low="93"
      average="96"
      high="98"
    />
  )
}
