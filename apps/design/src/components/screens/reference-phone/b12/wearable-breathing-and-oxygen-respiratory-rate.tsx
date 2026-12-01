import { ReadingPage } from "./parts"

export const title = "Wearable: Breathing and oxygen / Respiratory rate"

// Figma 903:7157: Respiratory rate, 14 /min in your usual range, the last 14
// days as a line, then Low 12, Average 14, High 16.
export default function WearableBreathingAndOxygenRespiratoryRate() {
  return (
    <ReadingPage
      title="Respiratory rate"
      value="14"
      unit="/min"
      points={[66.2, 112, 37.6, 37.6, 38.5, 8, 55.7, 49, 58.6, 92.9, 112, 24.2, 81.5, 68.1]}
      low="12"
      average="14"
      high="16"
    />
  )
}
