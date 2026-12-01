import { ReadingPage } from "./parts"

export const title = "Total body water"

// Figma 915:7789: clinic analyser, total body water 41 L in the usual range,
// its 14-day line, Low 40, Average 41, High 42.

export default function TotalBodyWater() {
  return (
    <ReadingPage
      title="Total body water"
      value="41"
      unit="L"
      ys={[8, 17.4, 40.2, 87, 30.9, 112, 25.7, 92.2, 76.6, 28.8, 104.7, 70.4, 111, 8]}
      low="40"
      average="41"
      high="42"
    />
  )
}
