import { ReadingPage } from "./parts"

export const title = "Spot SpO2"

// Figma 915:3014: Spot SpO2 from the wearable, 97 %, in your usual range.
// The 14-day line of spot checks, then Low 95, Average 97, High 99.

export default function SpotSpo2() {
  return (
    <ReadingPage
      title="Spot SpO2"
      value="97"
      unit="%"
      ys={[86.6, 50, 8, 112, 81, 43.4, 61.1, 8, 78.8, 45.6, 55.6, 98.7, 89.9, 34.6]}
      low="95"
      average="97"
      high="99"
    />
  )
}
