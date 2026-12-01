import { ReadingPage } from "./parts"

export const title = "Body water"

// Figma 915:7100: Body water from the home scale, 55 %, in your usual range.
// The 14-day line, then Low 53, Average 55, High 57.

export default function BodyWater() {
  return (
    <ReadingPage
      title="Body water"
      value="55"
      unit="%"
      ys={[112, 19.8, 69.5, 12.5, 101.1, 14.3, 8, 101.1, 75.8, 71.3, 46, 74, 46.9, 102.1]}
      low="53"
      average="55"
      high="57"
    />
  )
}
