import { ReadingPage } from "./parts"

export const title = "Distance"

// Figma 915:4654: Distance, 6.1 km in your usual range. The last 14 days as a
// line, then Low 3.0, Average 5.8, High 9.0.
export default function Distance() {
  return (
    <ReadingPage
      title="Distance"
      value="6.1"
      unit="km"
      ys={[111.1, 8, 9.8, 82.2, 65, 39.7, 73.1, 85.8, 112, 84.9, 48.7, 24.3, 63.2, 63.2]}
      low="3.0"
      average="5.8"
      high="9.0"
    />
  )
}
