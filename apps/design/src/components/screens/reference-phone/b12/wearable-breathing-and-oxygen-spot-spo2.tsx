import { ReadingPage } from "./parts"

export const title = "Wearable: Breathing and oxygen / Spot SpO2"

// Figma 903:7227: Spot SpO2, 97 % in your usual range, the last 14 spot checks
// as a line, then Low 95, Average 97, High 99.
export default function WearableBreathingAndOxygenSpotSpo2() {
  return (
    <ReadingPage
      title="Spot SpO2"
      value="97"
      unit="%"
      points={[86.6, 50, 8, 112, 81, 43.4, 61.1, 8, 78.8, 45.6, 55.6, 98.7, 89.9, 34.6]}
      low="95"
      average="97"
      high="99"
    />
  )
}
