import { ReadingPage } from "./parts"

export const title = "Active energy"

// Figma 915:4694: Active energy, 420 kcal in your usual range. The last 14 days
// as a line, then Low 250, Average 410, High 640.
export default function ActiveEnergy() {
  return (
    <ReadingPage
      title="Active energy"
      value="420"
      unit="kcal"
      ys={[13.3, 89.9, 8, 82.6, 12.2, 41.6, 89.9, 15.4, 60.5, 98.3, 96.2, 112, 38.5, 100.4]}
      low="250"
      average="410"
      high="640"
    />
  )
}
