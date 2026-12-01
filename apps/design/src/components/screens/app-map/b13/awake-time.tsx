import { ReadingPage } from "./parts"

export const title = "Awake time"

// Figma 915:4195: Awake time from the wearable, 20 min, in your usual range. The 14-day line
// over the usual band, then Low 10, Average 22, High 40.

export default function AwakeTime() {
  return (
    <ReadingPage
      title="Awake time"
      value="20"
      unit="min"
      ys={[19, 52, 10, 79, 68, 58, 70, 112, 8, 44, 108, 72, 33, 79]}
      low="10"
      average="22"
      high="40"
    />
  )
}
