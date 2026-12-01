import { ReadingPage } from "./parts"

export const title = "REM sleep"

// Figma 915:4115: REM sleep from the wearable, 1.8 h, in your usual range. The 14-day line
// over the usual band, then Low 1.3, Average 1.7, High 2.1.

export default function RemSleep() {
  return (
    <ReadingPage
      title="REM sleep"
      value="1.8"
      unit="h"
      ys={[83.6, 75.1, 57.2, 108.2, 8, 32.6, 98.8, 112, 16.5, 71.3, 10.8, 24.1, 59.1, 55.3]}
      low="1.3"
      average="1.7"
      high="2.1"
    />
  )
}
