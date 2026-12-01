import { ReadingPage } from "./parts"

export const title = "Deep sleep"

// Figma 915:4075: Deep sleep from the wearable, 1.4 h, in your usual range. The 14-day line
// over the usual band, then Low 1.0, Average 1.3, High 1.7.

export default function DeepSleep() {
  return (
    <ReadingPage
      title="Deep sleep"
      value="1.4"
      unit="h"
      ys={[111, 112, 45.2, 68.1, 100.6, 109.1, 9.9, 98.6, 32.8, 23.3, 105.3, 8, 63.3, 111]}
      low="1.0"
      average="1.3"
      high="1.7"
    />
  )
}
