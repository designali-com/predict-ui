import { ReadingPage } from "./parts"

export const title = "Visceral fat area"

// Figma 915:7869: clinic analyser, visceral fat area 78 cm2 in the usual
// range, its 14-day line, Low 70, Average 78, High 90.

export default function VisceralFatArea() {
  return (
    <ReadingPage
      title="Visceral fat area"
      value="78"
      unit="cm2"
      ys={[87.7, 93.5, 100.3, 107.1, 81.9, 107.1, 112, 57.6, 8, 28.4, 93.5, 102.3, 42, 55.6]}
      low="70"
      average="78"
      high="90"
    />
  )
}
