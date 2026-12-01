import { ReadingPage } from "./parts"

export const title = "Steps"

// Figma 915:4614: Steps, 8,420 in your usual range. The last 14 days as a line,
// then Low 4,100, Average 7,900, High 12,300.
export default function Steps() {
  return (
    <ReadingPage
      title="Steps"
      value="8,420"
      unit="steps"
      ys={[84.4, 13.3, 16.9, 112, 88.9, 41.8, 37.3, 40, 100.4, 111.1, 39, 8, 63.1, 104]}
      low="4,100"
      average="7,900"
      high="12,300"
    />
  )
}
